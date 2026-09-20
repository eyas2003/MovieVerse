import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const UserContext = createContext();

const getSavedUser = () => {
  try {
    const savedUser =
      localStorage.getItem("movieVerseUser");

    if (!savedUser) {
      return null;
    }

    return JSON.parse(savedUser);
  } catch (error) {
    console.error(
      "Error loading saved user:",
      error
    );

    localStorage.removeItem("movieVerseUser");

    return null;
  }
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  useEffect(() => {
    const users =
      JSON.parse(
        localStorage.getItem("movieVerseUsers")
      ) || [];

    const adminExists = users.find(
      (item) =>
        item.email === "admin@movieverse.com"
    );

    if (!adminExists) {
      const adminUser = {
        id: 1,
        name: "MovieVerse Admin",
        email: "admin@movieverse.com",
        password: "admin123",
        role: "admin",
      };

      users.push(adminUser);

      localStorage.setItem(
        "movieVerseUsers",
        JSON.stringify(users)
      );
    }

    const savedMovies =
      JSON.parse(
        localStorage.getItem("movieVerseMovies")
      ) || [];

    if (savedMovies.length === 0) {
      const defaultMovies = [
        {
          id: 101,
          title: "Inception",
          genre: "Science Fiction",
          year: 2010,
          rating: 5,
          description:
            "A thief enters people's dreams to steal secrets.",
          image:
            "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
        },
        {
          id: 102,
          title: "The Dark Knight",
          genre: "Action",
          year: 2008,
          rating: 5,
          description:
            "Batman faces the dangerous criminal known as the Joker.",
          image:
            "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        },
        {
          id: 103,
          title: "Interstellar",
          genre: "Science Fiction",
          year: 2014,
          rating: 5,
          description:
            "A group of explorers travels through space to save humanity.",
          image:
            "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        },
        {
          id: 104,
          title: "Avengers: Endgame",
          genre: "Action",
          year: 2019,
          rating: 5,
          description:
            "The Avengers fight to restore the universe.",
          image:
            "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        },
        {
          id: 105,
          title: "Titanic",
          genre: "Romance",
          year: 1997,
          rating: 5,
          description:
            "A romantic story aboard the famous Titanic ship.",
          image:
            "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        },
        {
          id: 106,
          title: "Spider-Man: No Way Home",
          genre: "Action",
          year: 2021,
          rating: 5,
          description:
            "Spider-Man faces enemies from different universes.",
          image:
            "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        },
      ];

      localStorage.setItem(
        "movieVerseMovies",
        JSON.stringify(defaultMovies)
      );
    }
  }, []);

  const login = (email, password) => {
    const users =
      JSON.parse(
        localStorage.getItem("movieVerseUsers")
      ) || [];

    const foundUser = users.find(
      (item) =>
        item.email.toLowerCase() ===
          email.toLowerCase() &&
        item.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    localStorage.setItem(
      "movieVerseUser",
      JSON.stringify(foundUser)
    );

    setUser(foundUser);

    return {
      success: true,
      user: foundUser,
    };
  };

  const register = (
    name,
    email,
    password
  ) => {
    const users =
      JSON.parse(
        localStorage.getItem("movieVerseUsers")
      ) || [];

    const existingUser = users.find(
      (item) =>
        item.email.toLowerCase() ===
        email.toLowerCase()
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already exists.",
      };
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password,
      role: "user",
    };

    const updatedUsers = [
      ...users,
      newUser,
    ];

    localStorage.setItem(
      "movieVerseUsers",
      JSON.stringify(updatedUsers)
    );

    return {
      success: true,
      user: newUser,
    };
  };

  const updateUser = (updatedUser) => {
    const users =
      JSON.parse(
        localStorage.getItem("movieVerseUsers")
      ) || [];

    const updatedUsers = users.map(
      (item) =>
        item.id === updatedUser.id
          ? updatedUser
          : item
    );

    localStorage.setItem(
      "movieVerseUsers",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "movieVerseUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
  };

  const logout = () => {
    localStorage.removeItem(
      "movieVerseUser"
    );

    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        register,
        updateUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}