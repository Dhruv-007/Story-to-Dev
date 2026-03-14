"""LangChain + Ollama integration for story analysis."""

import json
import os
import re

from langchain_community.llms import Ollama
from langchain_core.messages import HumanMessage, SystemMessage

from .prompts import SYSTEM_PROMPT, build_user_prompt
from .schemas import AnalyzeResponse


def get_ollama_llm():
    """Build Ollama LLM with env config."""
    base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
    model = os.getenv("OLLAMA_MODEL", "llama3")
    return Ollama(base_url=base_url, model=model)


def _repair_json(text: str) -> str:
    """Attempt to fix common LLM JSON output issues."""
    # Remove trailing commas before ] or }
    text = re.sub(r",\s*([}\]])", r"\1", text)
    return text


def _extract_json_fields(text: str) -> dict:
    """Fallback: extract expected keys with regex when JSON is malformed."""
    result = {
        "r_and_d": "",
        "developing_steps": [],
        "library_download_steps": [],
        "ide_prompt": "",
    }
    # String values: allow escaped quotes and newlines; stop at " followed by , or }
    for key in ["r_and_d", "ide_prompt"]:
        m = re.search(rf'"{key}"\s*:\s*"((?:(?:[^"\\]|\\.)*?))"\s*[,\}}]', text, re.DOTALL)
        if m:
            result[key] = m.group(1).replace("\\n", "\n").replace('\\"', '"')
        else:
            m = re.search(rf'"{key}"\s*:\s*"([^"]*)"', text)
            if m:
                result[key] = m.group(1).replace("\\n", "\n").replace('\\"', '"')
    # "developing_steps": ["...", "..."] — extract array of strings
    for key in ["developing_steps", "library_download_steps"]:
        arr_m = re.search(rf'"{key}"\s*:\s*\[\s*((?:"[^"]*"(?:\s*,\s*"[^"]*")*)?)\s*\]', text)
        if arr_m:
            inner = arr_m.group(1)
            result[key] = [s.strip().strip('"').replace('\\"', '"') for s in re.findall(r'"([^"]*)"', inner)]
    return result


def parse_llm_json(raw: str) -> AnalyzeResponse:
    """Extract JSON from LLM output and validate into AnalyzeResponse."""
    # Strip markdown code blocks if present
    text = raw.strip()
    if "```json" in text:
        text = text.split("```json")[1].split("```")[0].strip()
    elif "```" in text:
        text = text.split("```")[1].split("```")[0].strip()
    # Find first { and last }
    start = text.find("{")
    end = text.rfind("}") + 1
    if start >= 0 and end > start:
        text = text[start:end]
    text = _repair_json(text)
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        data = _extract_json_fields(text)
    return AnalyzeResponse(
        r_and_d=data.get("r_and_d", ""),
        developing_steps=data.get("developing_steps", []),
        library_download_steps=data.get("library_download_steps", []),
        ide_prompt=data.get("ide_prompt", ""),
    )


def analyze_story(user_story: str, tech_stack: str, context: str | None) -> AnalyzeResponse:
    """Run LLM chain and return structured analysis."""
    llm = get_ollama_llm()
    user_input = build_user_prompt(user_story, tech_stack, context)
    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=user_input),
    ]
    raw = llm.invoke(messages)
    if hasattr(raw, "content"):
        raw = raw.content
    return parse_llm_json(raw)
