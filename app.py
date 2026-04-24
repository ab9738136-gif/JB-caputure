from flask import Flask, render_template, url_for

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

# --- फुटवियर सेक्शन (सही डेटा के साथ) ---
@app.route('/footwear')
def footwear():
    footwear_collection = [
        {"file": "mojari1.jpg", "name": "राजसी हाथ से बनी मोजरी", "price": "₹2,499"},
        {"file": "heels1.jpg", "name": "गोल्डन ब्राइडल हील्स", "price": "₹4,999"},
        {"file": "juti1.jpg", "name": "नक्काशीदार कोल्हापुरी", "price": "₹1,899"},
        {"file": "men_shoes.jpg", "name": "रॉयल मखमल जूती (Mens)", "price": "₹3,500"},
        {"file": "party_wear.jpg", "name": "डिज़ाइनर सैंडल", "price": "₹5,200"}
    ]
    return render_template('footwear.html', collection=footwear_collection)

@app.route('/collections')
def collections():
    return render_template('collections.html')

@app.route('/jewelry')
def jewelry():
    return render_template('jewelry.html') 

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

# --- ब्राइडल सेक्शन (सभी 15 इमेजेस के साथ) ---
@app.route('/bridal')
def bridal():
    bridal_images = [
        {"file": "Bridal Lehengas.jpeg", "name": "शाही लाल संग्रह"},
        {"file": "bridal2.jpg", "name": "गोल्डन नक्काशी"},
        {"file": "lahga de.jpeg", "name": "पेस्टल ड्रीम्स"},
        {"file": "bridal4.jpg", "name": "हेरिटेज बनारसी"},
        {"file": "bridal5.jpg", "name": "रॉयल सिल्क"},
        {"file": "bridal6.jpg", "name": "डिज़ाइनर सूट"},
        {"file": "bridal7.jpg", "name": "दुल्हन श्रृंगार"},
        {"file": "bridal8.jpg", "name": "हैंडलूम साड़ी"},
        {"file": "bridal9.jpg", "name": "वेडिंग वियर"},
        {"file": "bridal10.jpg", "name": "नया कलेक्शन"},
        {"file": "bridal11.jpg", "name": "राजसी मंडप लुक"},
        {"file": "bridal12.jpg", "name": "विंटेज आभूषण"},
        {"file": "bridal13.jpg", "name": "आधुनिक पेस्टल थीम"},
        {"file": "bridal14.jpg", "name": "रॉयल घूंघट शॉट"},
        {"file": "bridal15.jpg", "name": "बनारसी सिल्क हेरिटेज"}
    ]
    return render_template('bridal.html', collection=bridal_images)

@app.route('/heritage')
def heritage():
    return render_template('heritage.html')

@app.route('/clothing')
def clothing():
    return render_template('clothing.html')

@app.route('/menswear')
def menswear():
    return render_template('menswear.html')

@app.route('/lookbook')
def lookbook():
    return render_template('lookbook.html')

@app.route('/appointment')
def appointment():
    return render_template('appointment.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
