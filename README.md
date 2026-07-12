# Scroll Animation

A simple scroll animation project built with **HTML**, **CSS**, and **JavaScript**. Elements slide into view from the left and right as the user scrolls down the page.

## Preview

![Scroll Animation Preview](./assets/screenshot.png)

## Features

- Scroll-triggered animations
- Elements slide in from both left and right
- Smooth CSS transitions
- Lightweight and beginner-friendly
- Built with vanilla JavaScript (no libraries)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

## How It Works

- Each `.box` element starts outside the viewport using `transform: translateX()`.
- On every scroll event, JavaScript checks each element's position using `getBoundingClientRect()`.
- When an element reaches the defined trigger point, the `show` class is added.
- The CSS transition animates the element into its original position.

## Project Structure

```
scroll-animation/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Clone the repository.

```bash
git clone https://github.com/NargesHaidari/Scroll-Animation.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

No installation or dependencies are required.

