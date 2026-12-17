const Movies = [
    {
        id: 1,
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "A thief enters people's dreams to steal their secrets."
    },
    {
        id: 2,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team travels through a wormhole to find a new home for humanity."
    },
    {
        id: 3,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman faces the Joker, a criminal mastermind."
    },
    {
        id: 4,
        title: "Avatar",
        genre: "Adventure",
        year: 2009,
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
        description: "A human explores the alien world of Pandora."
    },
    {
        id: 5,
        title: "Titanic",
        genre: "Romance",
        year: 1997,
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        description: "A love story aboard the famous Titanic ship."
    },
    {
        id: 6,
        title: "The Avengers",
        genre: "Action",
        year: 2012,
        rating: 8.0,
        image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        description: "Earth's greatest heroes unite to fight a dangerous enemy."
    },
    {
        id: 7,
        title: "Joker",
        genre: "Drama",
        year: 2019,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        description: "A struggling comedian slowly transforms into the Joker."
    },
    {
        id: 8,
        title: "Spider-Man: No Way Home",
        genre: "Action",
        year: 2021,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        description: "Peter Parker faces villains from different universes."
    },
    {
        id: 9,
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        description: "A hacker discovers the truth about his reality."
    },
    {
        id: 10,
        title: "Gladiator",
        genre: "Action",
        year: 2000,
        rating: 8.5,
        image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        description: "A Roman general seeks revenge after losing everything."
    },
    {
        id: 11,
        title: "The Lion King",
        genre: "Animation",
        year: 1994,
        rating: 8.5,
        image: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        description: "A young lion learns to become king of the Pride Lands."
    },
    {
        id: 12,
        title: "Finding Nemo",
        genre: "Animation",
        year: 2003,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
        description: "A father fish searches the ocean for his missing son."
    },
    {
        id: 13,
        title: "Forrest Gump",
        genre: "Drama",
        year: 1994,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        description: "A kind-hearted man experiences extraordinary historical events."
    },
    {
        id: 14,
        title: "The Wolf of Wall Street",
        genre: "Comedy",
        year: 2013,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
        description: "A stockbroker rises to wealth through questionable business practices."
    },
    {
        id: 15,
        title: "Dune",
        genre: "Sci-Fi",
        year: 2021,
        rating: 8.0,
        image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
        description: "A young man travels to a dangerous desert planet."
    },
    {
        id: 16,
        title: "John Wick",
        genre: "Action",
        year: 2014,
        rating: 7.4,
        image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
        description: "A retired hitman returns to the criminal underworld."
    },
    {
        id: 17,
        title: "Coco",
        genre: "Animation",
        year: 2017,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
        description: "A young musician discovers his family's mysterious history."
    },
    {
        id: 18,
        title: "The Shawshank Redemption",
        genre: "Drama",
        year: 1994,
        rating: 9.3,
        image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
        description: "Two prisoners develop a strong friendship inside prison."
    },
    {
        id: 19,
        title: "Iron Man",
        genre: "Action",
        year: 2008,
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
        description: "A billionaire inventor builds a powerful armored suit."
    },
    {
        id: 20,
        title: "The Conjuring",
        genre: "Horror",
        year: 2013,
        rating: 7.5,
        image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
        description: "Paranormal investigators help a family facing a terrifying presence."
    }
];

export default Movies;
