# Inside Tams Web Project

## Overview
The Inside Tams Web project is a web application designed to provide users with interactive documentation and features related to the Inside Tams platform. This project includes a user-friendly interface with pop-up documentation, a slider for stories, and a responsive navigation menu.

## Project Structure
```
inside-tams-web
├── web
│   ├── index.html          # Main HTML document for the web application
│   ├── css
│   │   ├── styles.css      # Main styles for the web application
│   │   └── popup.css       # Styles for the pop-up box
│   ├── function
│   │   ├── index.js        # Main JavaScript functionality
│   │   └── popup.js        # Logic for the pop-up box
│   └── docs
│       └── member-two.md   # Documentation content for "Member Name 2"
├── package.json            # Configuration file for npm
└── README.md               # Documentation for the project
```

## Features
- **Responsive Navigation**: A flexible navigation menu that allows users to access different sections of the application.
- **Slider for Stories**: An automatic slider that showcases various stories, enhancing user engagement.
- **Interactive Documentation**: Users can click on member names to view detailed documentation in a pop-up box.
- **Search Functionality**: A search overlay that allows users to search for specific content within the application.

## Setup Instructions
1. Clone the repository to your local machine.
2. Navigate to the project directory.
3. Install the necessary dependencies using npm:
   ```
   npm install
   ```
4. Open `web/index.html` in your web browser to view the application.

## Usage Guidelines
- Click on the member names in the navigation to view their documentation.
- Use the slider to browse through stories.
- Utilize the search feature to find specific content quickly.

## Contribution
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.