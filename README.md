# 🍀 Coin Flip Game

A colorful and interactive **React coin flip app** with smooth animations and local coin flip sound.  

---

## **Demo**

- Flip a coin and see Heads or Tails.
- Play a coin flip sound on every flip.
- Responsive, attractive 4K background and smooth animations.

---

## **Features**

- React + Framer Motion animation
- Local coin flip sound
- Fully responsive UI
- Docker-ready for deployment
- Easy to run locally or in a container

---

## **Project Structure**


coin-flip-app/
├─ public/
│ └─ index.html
├─ src/
│ ├─ App.js
│ ├─ App.css
│ ├─ index.js
│ └─ assets/
│ └─ coin-flip.mp3
├─ package.json
└─ Dockerfile


---

## **Installation (Local)**

1. Clone the repo:
```bash
git clone <your-repo-url>
cd coin-flip-app

**Install dependencies:**
npm install
**Start the app:**
npm start

**Docker**
Build the Docker image:
docker build -t coin-flip-app .
Run the container:
docker run -d -p 3000:80 --name coin-container coin-flip-app

Open http://localhost:3000
 to access the app.
