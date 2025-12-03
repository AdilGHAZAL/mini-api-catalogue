import unittest
from operations import addition, maximum, format_nom

class TestOperations(unittest.TestCase):
    def test_addition(self):
        self.assertEqual(addition(2, 3), 5)

    def test_maximum(self):
        self.assertEqual(maximum(1, 5, 3), 5)

    def test_format_nom(self):
        self.assertEqual(format_nom("dupont", "amine"), "DUPONT Amine")

if __name__ == "__main__":
    unittest.main()
