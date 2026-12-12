"""Pruebas sin red con una edición ficticia."""
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import verificar_entrega as v


def js(objeto):
    return json.dumps(objeto).encode()


class Entrega(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.raiz = Path(tmp.name).resolve()
        self.zip = self.raiz / "copia.zip"
        self.destino = self.raiz / "restaurada"
        self.version = "1" * 20
        urls = {"csv": "/datos/a.csv", "json": "/datos/a.json", "history_json": "/datos/historial/a.json"}
        punto = {"t": "2025", "v": 2}
        ficha = {"id": "a", "source": "F", "name": "A", "last": punto, "points": 2,
                 "files": {k: v.SITIO + r for k, r in urls.items()}}
        self.datos = {ruta: b"{}" for ruta in v.APOYO}
        self.datos[urls["csv"]] = b"# F\nperiodo,valor,estado\n2024,1,\n2025,2,\n"
        self.datos[urls["history_json"]] = js({"id": "a"})
        self.datos[urls["json"]] = js({"id": "a", "points": [{"t": "2024", "v": 1}, punto]})
        self.huella = v.sha(self.datos[urls["json"]])
        self.datos[v.WEB] = js({"indicators": [ficha], "total": 1})
        self.datos[v.MCP] = js({"version_catalogo": self.version, "sha256_json": {"a": self.huella},
                                "ind": [{"id": "a", "n": "A", "src": "F", "last": ["2025", 2]}]})
        self.crear()

    def crear(self):
        self.m = {"formato": 1, "catalogo": self.version, "archivos": {
            r: {"bytes": len(b), "sha256": v.sha(b)} for r, b in self.datos.items()}}
        self.ref = v.sha(js(self.m))
        for ruta, datos in {**self.datos, v.MANIFIESTO: js(self.m)}.items():
            f = self.raiz / ruta[1:]
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_bytes(datos)

    def test_restaurar_sin_sobrescribir(self):
        v.guardar(self.raiz, self.zip, self.ref)
        self.assertIn("2 puntos", v.restaurar(self.zip, self.destino, self.ref))
        with self.assertRaises(FileExistsError):
            v.restaurar(self.zip, self.destino, self.ref)

    def test_referencia(self):
        with self.assertRaises(ValueError):
            v.guardar(self.raiz, self.zip, "f" * 64)

    def test_alteracion(self):
        (self.raiz / "datos/a.csv").write_bytes(self.datos["/datos/a.csv"].replace(b"2024,1", b"2024,9"))
        with self.assertRaises(ValueError):
            v.guardar(self.raiz, self.zip, self.ref)

    def test_historico_discrepante_con_huellas_validas(self):
        self.datos["/datos/a.csv"] = self.datos["/datos/a.csv"].replace(b"2024,1", b"2024,9")
        self.crear()
        v.guardar(self.raiz, self.zip, self.ref)
        with self.assertRaisesRegex(ValueError, "2024"):
            v.restaurar(self.zip, self.destino, self.ref)

        self.assertFalse(self.destino.exists())

    def test_falta_historial(self):
        del self.m["archivos"]["/datos/historial/a.json"]
        with self.assertRaises(ValueError):
            v.cruzar(self.m, self.datos.get)

    def test_clave_repetida(self):
        with self.assertRaises(ValueError):
            v.leer(b'{"a":1,"a":2}')

    def test_ruta(self):
        self.m["archivos"]["/datos/../otro.json"] = self.m["archivos"]["/datos/a.json"]
        with self.assertRaises(ValueError):
            v.inventario(js(self.m), v.sha(js(self.m)))

    def test_sobrante(self):
        v.guardar(self.raiz, self.zip, self.ref)
        with ZipFile(self.zip, "a") as z:
            z.writestr("../sobrante", b"x")
        with self.assertRaises(ValueError):
            v.restaurar(self.zip, self.destino, self.ref)
        self.assertFalse(self.destino.exists())

    def test_muestra_rpc(self):
        def descargar(ruta, carga=None):
            if ruta == "/revision.json":
                return js({"integridad": self.ref, "catalogo": self.version})
            if ruta == v.MANIFIESTO:
                return js(self.m)
            if ruta == "/mcp":
                self.assertEqual(json.loads(carga)["params"]["arguments"]["indicador"], "a")
                dato = {"integridad": {"sha256_json": self.huella, "version_catalogo": self.version},
                        "ultimo_dato": {"periodo": "2025", "valor": 2}}
                return js({"result": {"content": [{"text": json.dumps(dato)}]}})
            return self.datos[ruta]
        with patch.object(v, "descargar", descargar):
            self.assertIn("1 indicadores", v.muestra())
            self.huella = "f" * 64
            with self.assertRaises(ValueError):
                v.muestra()


if __name__ == "__main__":
    unittest.main()
