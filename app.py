import os
from openrouter import OpenRouter
import dotenv
import json
import eel

dotenv.load_dotenv()
app_preference = input("Do you prefer Claude Code or Grok Bot? (Grok Bot saves message history)?: ")

if "Claude".lower() not in app_preference.lower():
    eel.init('grok-bot')

    apiKey = os.getenv("API_KEY")
    client = OpenRouter(api_key=apiKey)

    rules = ""
    skill = open("Agents.md", "r")
    rules = skill.read()
    skill.close()

    @eel.expose
    def agentic_ai(prompt) -> str:
        print('Received a prompt')
        response = client.chat.send(
            model="nvidia/nemotron-3-ultra-550b-a55b:free",
            messages=[{ "role": "user", "content": f"{rules} {prompt}" }],
        )

        response = response.choices[0].message.content
        response = json.loads(response)

        for x in response:
            dirname = os.path.dirname(x['filePath'])
            if dirname:
                os.makedirs(dirname, exist_ok=True)

            with open(x['filePath'], "w") as f:
                f.write(x['code'])
    
        return "✅ Successfully implemented your request."

    @eel.expose
    def save_to_db(bot_name: str, history: list) -> str:
        data = {}
        if os.path.exists("db.json"):
            with open("db.json", "r", encoding="utf-8") as f:
                try:
                    data = json.load(f)
                except json.JSONDecodeError:
                    data = {}

        if bot_name not in data:
            data[bot_name] = []

        data[bot_name].extend(history)

        with open("db.json", "w", encoding="utf-8") as g:
            json.dump(data, g, indent=2)

        return "✅ Done"

    @eel.expose
    def get_history(bot_name: str) -> list:
        if not os.path.exists("db.json"):
            return []
        with open("db.json", "r", encoding="utf-8") as f:
            try:
                data = json.load(f)
            except json.JSONDecodeError:
                return []
        return data.get(bot_name, [])
else:
    eel.init('claude-code/dist')
    
    apiKey = os.getenv("API_KEY")
    client = OpenRouter(api_key=apiKey)
    
    rules = ""
    skill = open("Agents.md", "r")
    rules = skill.read()
    skill.close()
    
    @eel.expose
    def agentic_ai(prompt) -> str:
        print('Received a prompt')
        response = client.chat.send(
            model="nvidia/nemotron-3-ultra-550b-a55b:free",
            messages=[{ "role": "user", "content": f"{rules} {prompt}" }],
        )
    
        response = response.choices[0].message.content
        response = json.loads(response)
    
        for x in response:
            dirname = os.path.dirname(x['filePath'])
            if dirname:
                os.makedirs(dirname, exist_ok=True)
    
            with open(x['filePath'], "w") as f:
                f.write(x['code'])
        
        return "✅ Successfully implemented your request."

eel.start('index.html', size=(1600, 900))