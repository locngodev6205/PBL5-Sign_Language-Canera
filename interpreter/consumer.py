from channels.generic.websocket import AsyncWebsocketConsumer
import json

class SignConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        await self.accept()

    async def receive(self, text_data):
        data = json.loads(text_data)

        # tạm thời echo lại
        await self.send(text_data=json.dumps({
            "result": "test"
        }))