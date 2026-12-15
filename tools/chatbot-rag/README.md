# Chatbot RAG tools (no cost, no network)

Rebuild after site content changes:

    python3 tools/chatbot-rag/build_rag_corpus.py   # sitemap pages -> data/chatbot-rag/corpus.jsonl (git-ignored)
    python3 tools/chatbot-rag/build_rag_index.py    # -> site/assets/chatbot/rag/rag-{fa,en,ar}.json
    python3 tools/chatbot-rag/sanitize_kb.py        # strip editor notes from the KB + kb-fallback.js (idempotent)

Bump RAG_VER in chatbot.js and VERSION in build_rag_index.py together when shards change.

Offline eval (dev only):

    cd tools/chatbot-rag/eval && npm i --no-save jsdom && node run_eval.js            # 23 scored questions
    node run_eval.js probes.json                                                      # extra unscored probes, read answers in last_run.json
