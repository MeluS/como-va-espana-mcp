"""Respuestas locales, sin llamadas al servidor."""
import unittest
from unittest.mock import patch
import io
import actualizar_readme as a


class Transporte(unittest.TestCase):
    def test_identidad_del_generador(self):
        with patch("urllib.request.urlopen", side_effect=[io.BytesIO(b'{"result":{}}'), io.BytesIO(b'{}')]) as abrir:
            a.llamar("tools/list")
            a.datos_abiertos()
        self.assertEqual(len(abrir.call_args_list), 2)
        for llamada in abrir.call_args_list:
            req = llamada.args[0]
            self.assertEqual(req.get_header("User-agent"), "como-va-espana-mcp-readme/1.0")
            self.assertEqual(req.get_header("Accept"), "application/json")


class Catalogo(unittest.TestCase):
    def setUp(self):
        self.item = dict(id="uno", nombre="Uno", seccion="Prueba", enlace="https://comovaespana.es/indicador/uno/")
        self.indice = dict(version_catalogo="v1", total_indicadores=1,
                           secciones=[dict(id="p", nombre="Prueba", indicadores=1)])
        self.pagina = dict(version_catalogo="v1", encontrados=1, indicadores=[self.item])
        self.web = dict(total=1, indicators=[dict(id="uno", name="Uno", section="p", url=self.item["enlace"])])
        for nombre, respuesta in [
            ("datos_abiertos", lambda: self.web),
            ("herramienta", lambda nombre, args: self.pagina if args else self.indice),
            ("llamar", lambda metodo, params: {metodo.split("/")[0]: [{"name": "prueba"}]}),
        ]:
            mock = patch.object(a, nombre, respuesta)
            mock.start()
            self.addCleanup(mock.stop)

    def test_completa(self):
        self.assertEqual(a.captura()[1], {"p": [self.item]})

    def test_sustitucion_mismo_total(self):
        self.item["id"] = "otro"
        self.assertRaises(ValueError, a.captura)

    def test_incompleta(self):
        self.pagina["indicadores"] = []
        self.assertRaises(ValueError, a.captura)

    def test_dos_versiones(self):
        self.pagina["version_catalogo"] = "v2"
        self.assertRaises(ValueError, a.captura)

    def test_enlace(self):
        self.item["enlace"] = "https://example.org/"
        self.assertRaises(ValueError, a.captura)

    def test_textos(self):
        self.assertRaises(ValueError, a.escapar, "persona@correo.invalid")
        self.assertNotIn("<", a.escapar("<b>texto</b>"))

    def test_paginacion(self):
        paginas = [{"tools": [{"name": "uno"}], "nextCursor": "dos"}, {"tools": [{"name": "dos"}]}]
        with patch.object(a, "llamar", side_effect=paginas):
            self.assertEqual(len(a.listar("tools")), 2)
        with patch.object(a, "llamar", return_value=paginas[0]):
            self.assertRaises(ValueError, a.listar, "tools")


if __name__ == "__main__":
    unittest.main()
