import unittest
import sys
import os
import json
import pandas as pd
from datetime import datetime

# Add parent directory to path to import app
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import generate_flashcards, export_flashcards_csv, export_flashcards_json, export_flashcards_anki

class TestFlashcardApp(unittest.TestCase):
    def setUp(self):
        self.sample_vocab = [
            {
                "So'z": "猫",
                "O'qilishi": "neko",
                "Ma'nosi": "cat"
            },
            {
                "So'z": "犬",
                "O'qilishi": "inu",
                "Ma'nosi": "dog"
            }
        ]

    def test_generate_flashcards(self):
        flashcards = generate_flashcards(self.sample_vocab)
        self.assertEqual(len(flashcards), 2)
        self.assertEqual(flashcards[0]['front'], "猫")
        self.assertEqual(flashcards[0]['back_reading'], "neko")
        self.assertTrue('timestamp' in flashcards[0])

    def test_export_flashcards_json(self):
        flashcards = generate_flashcards(self.sample_vocab)
        json_bytes = export_flashcards_json(flashcards)
        self.assertIsInstance(json_bytes, bytes)
        
        # Verify JSON content
        data = json.loads(json_bytes.decode('utf-8'))
        self.assertEqual(len(data), 2)
        self.assertEqual(data[0]['front'], "猫")

    def test_export_flashcards_csv(self):
        flashcards = generate_flashcards(self.sample_vocab)
        csv_bytes = export_flashcards_csv(flashcards)
        self.assertIsInstance(csv_bytes, bytes)
        
        # Verify CSV content
        content = csv_bytes.decode('utf-8-sig')
        self.assertIn("猫,neko,cat", content.replace('\r\n', '\n').replace('\n', ',')) 

    def test_export_flashcards_anki(self):
        flashcards = generate_flashcards(self.sample_vocab)
        anki_bytes = export_flashcards_anki(flashcards)
        self.assertIsInstance(anki_bytes, bytes)
        
        content = anki_bytes.decode('utf-8')
        lines = content.strip().split('\n')
        self.assertEqual(len(lines), 2)
        self.assertIn("猫\tneko - cat", lines)

if __name__ == '__main__':
    unittest.main()
