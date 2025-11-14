class Game {
  async getGames(category = "mmorpg") {
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "cc876d8e90msh654be03751ae67cp1c8cdfjsn1d495d1be055",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    const response = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      options
    );

    const data = await response.json();
    console.log(data);
    return data;
  }
}

// const game = new Game();
// game.getGames();

class UI {
  displayGames(games) {
    const container = document.querySelector("#gamesContainer");
    container.innerHTML = "";

    games.forEach((game) => {
      const div = document.createElement("div");
      div.className = "col";

      const card = document.createElement("div");
      card.className = "card h-100 bg-transparent";

      card.innerHTML = `
            
                          <img
                src="${game.thumbnail}"
                class="card-img-top m-auto mt-3"
                alt="game image"
              />
              <div class="card-body">
                <div class="d-flex justify-content-between">
                  <h5 class="card-title text-white">${game.title}</h5>
                  <span class="badge text-bg-primary p-2">Free</span>
                </div>
                <p class="card-text text-white text-center opacity-50">${game.short_description}</p>
              </div>
              <div class="card-footer justify-content-between d-flex small">
                <span class="badge badge-color">${game.genre}</span>
                <span class="badge badge-color">${game.platform}</span>
              </div>`;

      div.appendChild(card);
      container.appendChild(div);

      card.addEventListener("click", () => {
        document.querySelector("#games-section").classList.add("d-none");
        document.querySelector("#game-detail").classList.remove("d-none");

        document.getElementById("detail-img").src = game.thumbnail;
        document.getElementById(
          "detail-title"
        ).textContent = `Title:${game.title}`;
        document.getElementById(
          "detail-category"
        ).innerHTML = `Category : <span class="badge text-bg-info">${game.genre}</span>`;
        document.getElementById(
          "detail-platform"
        ).innerHTML = `Platform : <span class="badge text-bg-info">${game.platform}</span>`;
        document.getElementById(
          "detail-status"
        ).innerHTML = `Status: <span class="badge text-bg-info">Live</span>`;
        document.getElementById("detail-description").textContent =
          game.short_description;

        const showBtn = document.getElementById("showGame");
        showBtn.replaceWith(showBtn.cloneNode(true)); //to remove any previous event
        const newShowBtn = document.getElementById("showGame");

        newShowBtn.addEventListener("click", () => {
          window.open(game.game_url, "_blank");
        });
      });
    });
  }
}

class App {
  constructor() {
    // obj from classes
    this.game = new Game();
    this.ui = new UI();
    this.spinner = document.querySelector(".spinner");

    this.init();

    //   category from links
    document.querySelectorAll(".links a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault(); //for prevent reload page

        const selectedCategory = e.target.textContent;

        this.init(selectedCategory);

        document.querySelector(".links a.active")?.classList.remove("active");
        e.target.classList.add("active");
      });
    });

    document.getElementById("close-detail").addEventListener("click", () => {
      document.getElementById("game-detail").classList.add("d-none");
      document.getElementById("games-section").classList.remove("d-none");
    });
  }

  // select api from category
  async init(category = "mmorpg") {
    this.spinner.classList.remove("d-none");

    const games = await this.game.getGames(category);
    this.spinner.classList.add("d-none");

    this.ui.displayGames(games);
  }
}

const app = new App();
