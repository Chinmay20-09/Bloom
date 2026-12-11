from fastapi.testclient import TestClient
from main import app

client = TestClient(app)
input_data={
            "title": "My day",
            "content": "Today was productive.",
            "mood": 4,
            "img": "image.jpg",
        }

def test_get_journals():
    response = client.get("/journals")
    
    assert response.status_code == 200
def test_post_journals():
    response = client.post(
        "/journals",
        json=input_data
        
    )
    assert response.status_code ==200
    

def test_complete_flow():
    test_post_journals()
    response = client.get("/journals")
    journals = response.json()
    assert any(journal["title"]=="My day" for journal in journals)