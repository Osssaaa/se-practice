# Prompt-only simulation (declared)

The skill was not installed through an assistant's skill UI. Both chats ran as **fresh Claude sessions with no shared context**, with tools disabled by instruction. The wrapper text around each user message was identical apart from one thing: in chat 2, the exact text of `skills/bug-detector/SKILL.md` was pre-loaded as "the following skill is installed and enabled in this chat". The user messages are in `input-without-skill.md` and `input-with-skill.md`. They differ only in the first line, which is the deck's question.
