import os
import unittest
from unittest.mock import patch

from xparallel import chat_service


class OneAIProviderSelectionTests(unittest.TestCase):
    def setUp(self):
        self.env = patch.dict(os.environ, {}, clear=True)
        self.env.start()
        self.messages = [{"role": "user", "content": "Identify yourself"}]

    def tearDown(self):
        self.env.stop()

    @patch("xparallel.chat_service._ollama_chat")
    @patch("xparallel.chat_service._compatible_chat")
    def test_default_is_local_ollama_even_when_remote_key_exists(self, compatible, ollama):
        os.environ["XP_AI_API_KEY"] = "must-not-auto-select-remote"
        ollama.return_value = {"answer": "I am OneAI", "model": "local-model", "provider": "ollama"}
        result = chat_service.chat(self.messages, use_memory=False)
        ollama.assert_called_once()
        compatible.assert_not_called()
        self.assertEqual(result["assistant"], "OneAI")
        self.assertEqual(result["provider"], "ollama")

    @patch("xparallel.chat_service._ollama_chat")
    @patch("xparallel.chat_service._compatible_chat")
    def test_remote_provider_requires_explicit_selection(self, compatible, ollama):
        os.environ["XP_AI_PROVIDER"] = "openai-compatible"
        compatible.return_value = {"answer": "I am OneAI", "model": "remote-model", "provider": "openai-compatible"}
        result = chat_service.chat(self.messages, use_memory=False)
        compatible.assert_called_once()
        ollama.assert_not_called()
        self.assertEqual(result["assistant"], "OneAI")

    def test_unknown_provider_fails_closed(self):
        os.environ["XP_AI_PROVIDER"] = "gateway"
        with self.assertRaisesRegex(RuntimeError, "unsupported_ai_provider"):
            chat_service.chat(self.messages, use_memory=False)

    def test_system_contract_separates_identity_from_provider(self):
        self.assertIn("Your identity is OneAI", chat_service.SYSTEM)
        self.assertIn("interchangeable execution dependency", chat_service.SYSTEM)
        self.assertIn("Do not claim consciousness or sentience", chat_service.SYSTEM)


if __name__ == "__main__":
    unittest.main()
