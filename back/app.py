import requests
from flask import Flask, jsonify
from flask_cors import CORS
import os


app = Flask(__name__)
CORS(app)

@app.route('/')
def index():
    return "<h1>SQI-Intelligent API Server</h1><p>Statut : Operationnel</p>"

API_KEY = os.getenv('API_KEY', 'TA_CLE_API_ICI')
VILLE = "Sale,MA"

def check_meteo():
    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={VILLE}&appid={API_KEY}&units=metric"
        response = requests.get(url).json()
        temp = response['main']['temp']
        # On regarde s'il y a des nuages ou de la pluie
        temps_actuel = response['weather'][0]['main']
        return temp, temps_actuel
    except:
        return 25, "Clear" # Valeurs par défaut en cas d'erreur

@app.route('/api/status')
def get_status():
    temperature, ciel = check_meteo()
    
    # CHANGE CETTE VALEUR POUR TESTER : 
    # Mets 25 pour voir la pompe s'allumer (Sol sec)
    # Mets 60 pour voir la pompe s'éteindre (Sol humide)
    humidite_sol = 25  

    if humidite_sol < 30 and "Rain" not in ciel:
        decision = "ON (Arrosage actif)"
        couleur = "#00FF00" # Vert
    else:
        decision = "OFF (Repos)"
        couleur = "#FF0000" # Rouge

    return jsonify({
        "humidite": humidite_sol,
        "temperature_air": temperature,
        "ciel": ciel,
        "pompe": decision,
        "status_color": couleur, # On envoie la couleur directement au front !
        "ville": "Salé"
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)