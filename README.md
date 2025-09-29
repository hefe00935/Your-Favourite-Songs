# 🎵 Mood Music Visualizer

A modern, interactive music visualizer where you can upload MP3s per mood, play random songs, and watch a live visualizer with a colorful particle background.

## Features

* Upload MP3 songs for moods: Happy, Sad, Chill, Energetic
* Play a random song for each mood
* Remove songs from a mood list
* Real-time music visualizer
* Animated particle background
* Fully in-memory (no storage; session-based)

## 💻 How to Run

Follow these steps to run the Mood Music Visualizer locally:

### 1. Clone the Repository

```bash
git clone https://github.com/hefe00935/Your-Favourite-Songs.git
cd Your-Favourite-Songs
```

### 2. Open the HTML File

You don’t need any server or installation. Just open the `index.html` file in your browser.

* **Option 1:** Double-click the `index.html` file in your project folder.
* **Option 2:** Right-click → “Open With” → Your preferred browser.

### 3. Upload Songs

1. Select a mood from the dropdown menu (😊 Happy, 😢 Sad, 😎 Chill, ⚡ Energetic).
2. Click **Choose File** and select one or more MP3 files.
3. Click **Add Songs**.

You should see your songs listed under the selected mood.

### 4. Play Music

* Click a **Play Random** button for any mood.
* The audio will start playing, and the visualizer will animate with the music.
* Only **one song plays at a time**.

### 5. Remove Songs

* Click the **❌ button** next to a song to remove it from the mood list.
* The list updates immediately.

### 6. Enjoy!

* The particle background and visualizer respond to the currently playing song.
* Upload new songs or switch moods anytime.

## ⚠️ Notes

* The app works **in-memory only**, so all uploaded songs will be **cleared if you reload the page**.
* Only **MP3 files** are supported.
* Best viewed in modern browsers (Chrome, Firefox, Edge).

### Optional: Run on a Local Server (Recommended)

For better browser compatibility (especially with audio APIs):

1. Install a simple HTTP server:

```bash
npm install -g http-server
```

2. Run the server in the project folder:

```bash
http-server
```

3. Open the displayed URL (e.g., `http://127.0.0.1:8080`) in your browser.

## 🛠 Tech Used

* HTML, CSS, JavaScript
* Web Audio API for visualizer
* Canvas for visual effects
