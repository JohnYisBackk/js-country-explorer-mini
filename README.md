# 🌍 Country Explorer Mini

A modern, responsive country explorer built with **HTML, CSS, and Vanilla JavaScript**.

Explore countries around the world, search by name, filter by continent, and discover essential information about each country through a clean, interactive interface.

## 🌐 Live Demo

[View Live Demo](https://johnyisbackk.github.io/js-country-explorer-mini/)

## 📸 Preview

![Country Explorer Mini Preview](./assets/preview.png)

## ✨ Features

- 🌎 **Country Explorer** – Browse countries with their flags and key details.
- 🔎 **Live Search** – Instantly search countries by name.
- 🗺️ **Continent Filters** – Filter countries by Europe, Asia, Africa, Americas, and Oceania.
- 👥 **Population Data** – Display population information from an additional public dataset.
- 🏙️ **Country Details** – View capital city, region, population, and area.
- ⚡ **Async Data Fetching** – Load and combine data from two sources using `fetch()`, `async/await`, and `Promise.all()`.
- 🔄 **Loading & Error States** – Display loading feedback, handle request failures, and retry fetching.
- 📭 **Empty State** – Inform users when no countries match their search.
- 📱 **Responsive Design** – Optimized layouts for desktop, tablet, and mobile.
- ✨ **Sticky Navigation** – Dynamic header styling when scrolling.
- ♿ **Accessibility** – Accessible filter button states using ARIA attributes.

## 🛠️ Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Fetch API
- Async / Await
- Promise.all()
- Lucide Icons
- Git & GitHub

## 🌐 Data Sources

**Country information:**

https://github.com/mledoze/countries

**Population information:**

https://github.com/samayo/country-json

**Country flags:**

https://flagcdn.com

Population records are matched by country name. Some countries may display `N/A` when a matching record is unavailable. Population figures come from a historical dataset and should not be treated as current population estimates.

## 🚀 Getting Started

1. Clone the repository:

   `git clone https://github.com/JohnYisBackk/country-explorer-mini.git`

2. Open the project folder.

3. Run `index.html` using a local development server, such as the VS Code Live Server extension.

4. Explore countries around the world!

## 🧠 What I Practiced

This project helped me strengthen my understanding of:

- Fetching data from multiple external sources.
- Handling asynchronous JavaScript with `async/await`.
- Using `Promise.all()` to coordinate multiple requests.
- Combining datasets using `.map()`, `.find()`, and the spread syntax.
- Managing application state.
- Filtering and searching arrays.
- Dynamically rendering content in the DOM.
- Handling loading, error, and empty states.
- Building responsive and accessible user interfaces.

## 👨‍💻 Author

**Samuel Jahn**

- GitHub: https://github.com/JohnyIsBackk
- Portfolio: https://samueljahn.sk

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
