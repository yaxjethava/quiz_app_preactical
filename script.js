// Questions
const questions = [
    {
        id: 2,
        question: "Which tag is used to define a client-side script in HTML?",
        options: ["<script>", "<style>", "<meta>", "<code>"],
        answer: "<script>"
    },
    {
        id: 3,
        question: "A man buys an article for ₹240 and sells it for ₹300. Find the profit percentage.",
        options: ["20%", "22.5%", "25%", "30%"],
        answer: "25%"
    },
    {
        id: 4,
        question: "Which attribute is used to specify an image source in HTML?",
        options: ["href", "src", "link", "data"],
        answer: "src"
    },
    {
        id: 5,
        question: "Which CSS layout system provides two-dimensional control (rows and columns)?",
        options: ["Flexbox", "Grid", "Float", "Inline-block"],
        answer: "Grid"
    },
    {
        id: 6,
        question: "Which of the following is a void element in HTML?",
        options: ["<div>", "<img>", "<p>", "<span>"],
        answer: "<img>"
    },
    {
        id: 7,
        question: "Which Bootstrap class makes a button primary-colored?",
        options: ["btn-main", "btn-default", "btn-primary", "btn-blue"],
        answer: "btn-primary"
    },
    {
        id: 8,
        question: "Which element is used to embed video in HTML5?",
        options: ["<media>", "<video>", "<source>", "<iframe>"],
        answer: "<video>"
    },
    {
        id: 9,
        question: "What is the Bootstrap Grid System based on?",
        options: ["JavaScript", "Tables", "Rows and Columns (12-column layout)", "CSS Flexbox only"],
        answer: "Rows and Columns (12-column layout)"
    },
    {
        id: 11,
        question: "How many ways can CSS be added to a project?",
        options: ["1", "2", "3", "4"],
        answer: "3"
    },
    {
        id: 12,
        question: "What does the <meta charset='UTF-8'> tag do?",
        options: ["Sets the font to UTF", "Sets the page’s character encoding", "Loads UTF styles", "Nothing"],
        answer: "Sets the page’s character encoding"
    },
    {
        id: 13,
        question: "If the ratio of boys to girls in a class is 4:5 and there are 36 boys, how many girls are there?",
        options: ["45", "40", "30", "48"],
        answer: "45"
    },
    {
        id: 14,
        question: "Which unit is relative to the font-size of the element?",
        options: ["px", "em", "%", "rem"],
        answer: "em"
    },
    {
        id: 15,
        question: "What does display: flex; do?",
        options: ["Hides an element", "Makes the container use Flexbox layout", "Makes text bold", "Floats elements left"],
        answer: "Makes the container use Flexbox layout"
    },
    {
        id: 16,
        question: "What is 25% of 480?",
        options: ["120", "100", "140", "130"],
        answer: "120"
    },
    {
        id: 19,
        question: "What does the z-index property in CSS control?",
        options: ["Background color", "Stacking order", "Font weight", "Flex direction"],
        answer: "Stacking order"
    },
    {
        id: 20,
        question: "Which of these tags is a metadata tag in HTML?",
        options: ["<script>", "<link>", "<meta>", "<title>"],
        answer: "<meta>"
    },
    {
        id: 21,
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<a>", "<link>", "<href>", "<nav>"],
        answer: "<a>"
    },
    {
        id: 22,
        question: "What is a major difference between HTML4 and HTML5?",
        options: ["HTML5 doesn’t support JavaScript", "HTML5 uses XHTML rules", "HTML5 introduces semantic elements like <article>, <section>, etc.", "HTML4 supports video playback"],
        answer: "HTML5 introduces semantic elements like <article>, <section>, etc."
    },
    {
        id: 23,
        question: "Which one is a semantic tag introduced in HTML5?",
        options: ["<div>", "<header>", "<br>", "<font>"],
        answer: "<header>"
    },
    {
        id: 24,
        question: "What does the position: relative; do in CSS?",
        options: ["Removes the element from the document", "Fixes element to screen", "Positions relative to its normal position", "Makes it float"],
        answer: "Positions relative to its normal position"
    },
    {
        id: 25,
        question: "What is the default behavior of a block-level element?",
        options: ["It only occupies the space of its content", "It starts on a new line and takes up the full width", "It stays inline with other elements", "It floats to the right"],
        answer: "It starts on a new line and takes up the full width"
    },
    {
        id: 26,
        question: "Which CSS Grid property defines the number of columns?",
        options: ["grid-template-rows", "grid-columns", "grid-template-columns", "columns"],
        answer: "grid-template-columns"
    },
    {
        id: 27,
        question: "What is the correct HTML5 doctype declaration?",
        options: ["<!DOCTYPE html5>", "<!DOCTYPE HTML PUBLIC>", "<!DOCTYPE html>", "<!html>"],
        answer: "<!DOCTYPE html>"
    },
    {
        id: 28,
        question: "What is the next number in the series: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        answer: "30"
    },
    {
        id: 29,
        question: "A train running at 60 km/h covers a distance in 4 hours. What is the distance?",
        options: ["180 km", "200 km", "240 km", "260 km"],
        answer: "240 km"
    },
    {
        id: 30,
        question: "What does the target='_blank' attribute do in an anchor tag?",
        options: ["Opens the link in the same tab", "Opens the link in a new tab or window", "Makes the link download automatically", "Scrolls to the top of the page"],
        answer: "Opens the link in a new tab or window"
    },
    {
        id: 31,
        question: "Which class is used to create a responsive row in Bootstrap?",
        options: [".grid-row", ".container", ".row", ".grid-container"],
        answer: ".row"
    },
    {
        id: 32,
        question: "Which of the following best describes the Box Model in CSS?",
        options: ["A way to create boxes using div", "A model that describes different HTML versions", "A concept used to layout elements using margin, border, padding, and content", "A Flexbox structure"],
        answer: "A concept used to layout elements using margin, border, padding, and content"
    },
    {
        id: 34,
        question: "Which CSS property changes the text color?",
        options: ["background-color", "text-color", "font-color", "color"],
        answer: "color"
    },
    {
        id: 35,
        question: "If 5 pens cost ₹75, how many pens can be bought for ₹300?",
        options: ["10", "15", "20", "25"],
        answer: "20"
    },
    {
        id: 36,
        question: "A shopkeeper buys a product for ₹800 and sells it for ₹1,000. What is the profit percentage?",
        options: ["20%", "22.5%", "25%", "30%"],
        answer: "25%"
    },
    {
        id: 37,
        question: "What is the first step a browser takes after receiving an HTML file?",
        options: ["Apply CSS", "Parse HTML and build DOM", "Render layout", "Execute JavaScript"],
        answer: "Parse HTML and build DOM"
    },
    {
        id: 38,
        question: "DOM stands for:",
        options: ["Document Object Model", "Data Object Management", "Dynamic Output Model", "Document Oriented Mapping"],
        answer: "Document Object Model"
    },
    {
        id: 39,
        question: "Which engine is responsible for rendering HTML in Chrome browser?",
        options: ["Gecko", "Blink", "Trident", "WebKit"],
        answer: "Blink"
    },
    {
        id: 40,
        question: "When a browser parses HTML, it creates a tree-like structure called:",
        options: ["CSSOM", "DOM Tree", "Render Tree", "Event Loop"],
        answer: "DOM Tree"
    },
    {
        id: 41,
        question: "Which process combines DOM and CSSOM to create the Render Tree?",
        options: ["Parsing", "Painting", "Layout", "Attachment"],
        answer: "Parsing"
    },
    {
        id: 42,
        question: "What is the correct order of browser rendering steps?",
        options: [
            "DOM → CSSOM → Render Tree → Layout → Painting",
            "CSSOM → DOM → Painting → Layout → Render Tree",
            "Layout → DOM → CSSOM → Painting → Render Tree",
            "Painting → Render Tree → DOM → Layout → CSSOM"
        ],
        answer: "DOM → CSSOM → Render Tree → Layout → Painting"
    },
    {
        id: 43,
        question: "What happens in the 'layout' stage of rendering?",
        options: [
            "HTML is parsed",
            "CSS is applied",
            "Size and position of elements are calculated",
            "Pixels are drawn on the screen"
        ],
        answer: "Size and position of elements are calculated"
    },
    {
        id: 44,
        question: "Which component of the browser is responsible for interpreting HTML and building the DOM?",
        options: [
            "JavaScript Engine",
            "Rendering Engine",
            "Layout Engine",
            "Network Layer"
        ],
        answer: "Rendering Engine"
    },
    {
        id: 45,
        question: "If an external CSS file is included in HTML, the browser must:",
        options: [
            "Render HTML first and ignore CSS",
            "Wait until CSS is downloaded and parsed before rendering",
            "Render without styles",
            "Skip building the DOM"
        ],
        answer: "Wait until CSS is downloaded and parsed before rendering"
    },
    {
        id: 46,
        question: "Which browser engine is used by Mozilla Firefox?",
        options: ["Blink", "Gecko", "WebKit", "Presto"],
        answer: "Gecko"
    },
    {
        id: 47,
        question: "What is 'critical rendering path'?",
        options: [
            "Sequence of steps for compiling JavaScript",
            "Steps a browser takes to convert HTML, CSS, JS into pixels",
            "Path for resolving hyperlinks",
            "Rendering errors log"
        ],
        answer: "Steps a browser takes to convert HTML, CSS, JS into pixels"
    },
    {
        id: 48,
        question: "JavaScript execution can block rendering because:",
        options: [
            "It changes the DOM",
            "It skips CSSOM creation",
            "It renders pixels directly",
            "It only works asynchronously"
        ],
        answer: "It changes the DOM"
    },
    {
        id: 49,
        question: "Which optimization reduces reflow and repaint operations in the rendering process?",
        options: [
            "Using inline CSS",
            "Minimizing DOM manipulations",
            "Adding more HTML tags",
            "Using multiple CSS files"
        ],
        answer: "Minimizing DOM manipulations"
    },
    {
        id: 50,
        question: "In which phase does the browser convert the render tree into actual screen pixels?",
        options: ["Parsing", "Layout", "Painting", "CSSOM creation"],
        answer: "Painting"
    },
    {
        id: 51,
        question: "Which of the following improves critical rendering path performance the most?",
        options: [
            "Adding blocking scripts at the top",
            "Deferring JavaScript execution",
            "Using multiple nested DOM elements",
            "Using larger CSS files"
        ],
        answer: "Deferring JavaScript execution"
    },
    {
        id: 52,
        question: "If the ratio of boys to girls in a class is 3:2 and there are 30 boys, how many girls are there?",
        options: ["15", "20", "18", "25"],
        answer: "20"
    },
    {
        id: 53,
        question: "Which of the following CSS property specifies the look and design of an outline?",
        options: ["outline-style", "outline-format", "outline-font", "none of the mentioned"],
        answer: "outline-style"
    },
    {
        id: 54,
        question: "A number is increased by 20% and then decreased by 20%. What is the net percentage change?",
        options: ["0%", "4%", "2%", "–4%"],
        answer: "–4%"
    },
    {
        id: 55,
        question: "Which of the following CSS property is used to make the text bold?",
        options: ["text-decoration: bold", "font-weight: bold", "font-style: bold", "text-align: bold"],
        answer: "font-weight: bold"
    },
    {
        id: 56,
        question: "Which of the following values specifies the dotted border?",
        options: ["border-style: dot", "border-style: dotted", "border-dot", "None of the above"],
        answer: "border-style: dotted"
    },
    {
        id: 57,
        question: "Which of the following CSS property is used to set the color of the text?",
        options: ["text-decoration", "pallet", "colour", "color"],
        answer: "color"
    },
    {
        id: 58,
        question: "What does the z-index property in CSS control?",
        options: ["Background color", "Stacking order", "Font weight", "Flex direction"],
        answer: "Stacking order"
    },
    {
        id: 59,
        question: "What is the default breakpoint for the col-md- class in Bootstrap?",
        options: ["1200px", "576px", "768px", "992px"],
        answer: "768px"
    },
    {
        id: 60,
        question: "Which class in Bootstrap applies a hover effect to a specific table row or cell?",
        options: ["Active", "Hoverable", "Highlight", "Danger"],
        answer: "Hoverable"
    },
    {
        id: 61,
        question: "What will be the output of the following CSS code snippet? h1 {color: 'green';}",
        options: ["nothing happens", "error occurs", "heading becomes dark-green", "heading becomes green"],
        answer: "error occurs"
    },
    {
        id: 62,
        question: "Which of the following box-sizing property value is described by width and height include content, padding, and borders?",
        options: ["border-box", "content-box", "content-box (duplicate)", "none of the mentioned"],
        answer: "border-box"
    },
    {
        id: 63,
        question: "What is the simple interest on ₹1,000 at 10% per annum for 2 years?",
        options: ["₹100", "₹200", "₹150", "₹250"],
        answer: "₹200"
    },
    {
        id: 64,
        question: "Which class is used to float an element to the right in Bootstrap?",
        options: ["float-left", "align-right", "float-right", "pull-right"],
        answer: "float-right"
    },
    {
        id: 65,
        question: "What does the <meta charset='UTF-8'> tag do?",
        options: ["Sets the font to UTF", "Sets the page’s character encoding", "Loads UTF styles", "Nothing"],
        answer: "Sets the page’s character encoding"
    },
    {
        id: 66,
        question: "Which class is used to create a responsive row in Bootstrap?",
        options: [".grid-row", ".container", ".row", ".grid-container"],
        answer: ".row"
    },
    {
        id: 67,
        question: "Which of the following is not the property of the CSS box model?",
        options: ["margin", "color", "width", "height"],
        answer: "color"
    },
    {
        id: 68,
        question: "The content must be placed within ________ in Bootstrap.",
        options: ["Rows", "Containers", "Columns", "None of the mentioned"],
        answer: "Containers"
    },
    {
        id: 69,
        question: "Which of the following is not an appropriate value for overflow element?",
        options: ["hidden", "auto", "scroll", "fixed"],
        answer: "fixed"
    },
    {
        id: 70,
        question: "Which of the following CSS Property controls how an element is positioned?",
        options: ["static", "position", "fix", "set"],
        answer: "position"
    },
    {
        id: 71,
        question: "Which of the following CSS property defines the space between cells in a table?",
        options: ["border-spacing", "border-style", "border", "none of the mentioned"],
        answer: "border-spacing"
    },
    {
        id: 72,
        question: "The average of 4 numbers is 25. If one number is 30, what is the average of the remaining three?",
        options: ["20", "22", "24", "26"],
        answer: "24"
    },
    {
        id: 73,
        question: "Which of the following best describes the Box Model in CSS?",
        options: ["A way to create boxes using div", "A model that describes different HTML versions", "A concept used to layout elements using margin, border, padding, and content", "A Flexbox structure"],
        answer: "A concept used to layout elements using margin, border, padding, and content"
    },
    {
        id: 74,
        question: "What is the purpose of the card class in Bootstrap?",
        options: ["To create interactive buttons", "To create a flexible content container with optional headers and footers", "To apply borders to an element", "To align text within a grid"],
        answer: "To create a flexible content container with optional headers and footers"
    },
    {
        id: 75,
        question: "Which of the following bootstrap styles can be used to create a default progress bar?",
        options: [".nav-progress", ".link-progress-bar", ".progress, .progress-bar", "All of the mentioned"],
        answer: ".progress, .progress-bar"
    },
    {
        id: 76,
        question: "Which unit is relative to the font-size of the element?",
        options: ["px", "em", "%", "rem"],
        answer: "em"
    },
    {
        id: 77,
        question: "Which of the following property is used to align the text in a table?",
        options: ["text-align", "align", "text", "none of the mentioned"],
        answer: "text-align"
    },
    {
        id: 78,
        question: "A can complete a task in 10 days and B can do it in 15 days. How long will they take if they work together?",
        options: ["6 days", "7.5 days", "5 days", "6.67 days"],
        answer: "6 days"
    },
    {
        id: 79,
        question: "A train travels 180 km in 3 hours. What is its average speed?",
        options: ["60 km/h", "90 km/h", "45 km/h", "30 km/h"],
        answer: "60 km/h"
    },
    {
        id: 80,
        question: "Which of the following property allows a marquee to be used in the case of a text-overflow?",
        options: ["overflow-marquee", "overflow-style", "overflow-text", "none of the mentioned"],
        answer: "none of the mentioned"
    },
    {
        id: 81,
        question: "What is 3/5 of 250?",
        options: ["130", "150", "125", "120"],
        answer: "150"
    },
    {
        id: 82,
        question: "How does the class col-6 affect the width of a column in a Bootstrap grid?",
        options: ["Spans half of the screen", "Spans one-sixth of the screen", "Spans six pixels wide", "None of the above"],
        answer: "Spans half of the screen"
    },
    {
        id: 83,
        question: "Which framework is Bootstrap built on?",
        options: ["CSS", "JavaScript", "PHP", "None of the above"],
        answer: "CSS"
    },
    {
        id: 84,
        question: "How do Bootstrap’s utility classes for visibility help in responsive design?",
        options: ["By hiding or showing elements at specific breakpoints", "By changing color schemes", "By resizing elements", "By changing font sizes"],
        answer: "By hiding or showing elements at specific breakpoints"
    },
    {
        id: 85,
        question: "What is the purpose of the Bootstrap class row?",
        options: ["To align text", "To create a horizontal grouping of columns", "To set borders", "To add padding"],
        answer: "To create a horizontal grouping of columns"
    },
    {
        id: 86,
        question: "How can you make a video responsive in Bootstrap so it maintains aspect ratio as the viewport changes?",
        options: ["Wrap the video in a container with the .embed-responsive class", "Use the .video-responsive class", "Use the .video-scale class", "Apply .aspect-ratio to the video"],
        answer: "Wrap the video in a container with the .embed-responsive class"
    },
    {
        id: 87,
        question: "A man can complete a work in 15 days. In how many days will 3 men complete the same work?",
        options: ["5 days", "45 days", "15 days", "10 days"],
        answer: "5 days"
    },
    {
        id: 88,
        question: "What does the md in Bootstrap’s grid class .col-md-4 stand for?",
        options: ["Medium devices", "Medium density", "Medium display", "Medium design"],
        answer: "Medium devices"
    },
    {
        id: 89,
        question: "The average of 5 numbers is 48. What is the total sum?",
        options: ["238", "248", "240", "250"],
        answer: "240"
    },
    {
        id: 90,
        question: "If a Bootstrap navbar is not responsive, what is a common oversight to check for?",
        options: ["Missing viewport meta tag", "Incorrect CSS link", "Outdated Bootstrap version", "All of the above"],
        answer: "All of the above"
    },
    {
        id: 91,
        question: "Which class is used to ensure that an image is responsive and scales with the parent element in Bootstrap?",
        options: [".img-responsive", ".img-scale", ".img-fluid", ".responsive-img"],
        answer: ".img-fluid"
    },
    {
        id: 92,
        question: "A rectangle has length 10 and breadth 6. What is the area?",
        options: ["60", "16", "32", "40"],
        answer: "60"
    },
    {
        id: 93,
        question: "Which class adds a responsive horizontal margin in Bootstrap?",
        options: [".mx-auto", ".mx-responsive", ".mx-width", ".mx-fill"],
        answer: ".mx-auto"
    },
    {
        id: 94,
        question: "Which class adjusts the alignment of elements within a column in Bootstrap’s grid system?",
        options: [".align-items-start", ".align-items-end", ".justify-content-center", ".row-align"],
        answer: ".align-items-start"
    },
    {
        id: 95,
        question: "If 25% of a number is 30, then what is the number?",
        options: ["100", "110", "120", "150"],
        answer: "120"
    },
    {
        id: 96,
        question: "What is the purpose of the Bootstrap “container” class?",
        options: ["To enhance text readability", "To manage server requests", "To structure the layout", "To style images"],
        answer: "To structure the layout"
    },
    {
        id: 97,
        question: "What type of design approach does Bootstrap emphasize?",
        options: ["Content-first", "Mobile-first", "Graphics-first", "None of the above"],
        answer: "Mobile-first"
    },
    {
        id: 98,
        question: "What does the col- prefix in Bootstrap indicate?",
        options: ["Column control", "Container sizing", "Color adjustment", "Cursor change"],
        answer: "Column control"
    },
    {
        id: 99,
        question: "Find the next number in the series: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        answer: "30"
    },
    {
        id: 100,
        question: "Bootstrap’s grid system is based on how many columns?",
        options: ["10", "12", "14", "16"],
        answer: "12"
    },
    {
        id: 101,
        question: "Bootstrap is mainly used for:",
        options: ["Server-side operations", "Network security", "Front-end development", "Data analysis"],
        answer: "Front-end development"
    },
    {
        id: 102,
        question: "Which company originally developed Bootstrap?",
        options: ["Google", "Twitter", "Facebook", "Microsoft"],
        answer: "Twitter"
    },
    {
        id: 103,
        question: "A train travels at 60 km/h. How far will it go in 2 hours 30 minutes?",
        options: ["120 km", "130 km", "150 km", "180 km"],
        answer: "150 km"
    },
    {
        id: 104,
        question: "What is the primary function of Bootstrap’s responsive classes?",
        options: ["To add animations to elements", "To dynamically change the layout based on screen size", "To enhance security features", "To integrate third-party APIs"],
        answer: "To dynamically change the layout based on screen size"
    },
    {
        id: 105,
        question: "How do you programmatically hide a modal using Bootstrap’s JavaScript API?",
        options: ["$('#myModal').modal('hide')", "$('#myModal').hide()", "$('#myModal').close()", "$('.modal').hide()"],
        answer: "$('#myModal').modal('hide')"
    },
    {
        id: 106,
        question: "12 men can complete a task in 6 days. How many men are needed to complete it in 4 days?",
        options: ["8", "18", "20", "16"],
        answer: "18"
    },
    {
        id: 107,
        question: "Which of the following Bootstrap styles can be used to create a default progress bar?",
        options: [".nav-progress", ".link-progress-bar", ".progress, .progress-bar", "All of the mentioned"],
        answer: ".progress, .progress-bar"
    },
    {
        id: 108,
        question: "What is a key strategy when using Bootstrap to create a web design that adjusts to multiple device orientations?",
        options: ["Using fixed-width containers", "Using fluid containers", "Using absolute positioning", "Using static positioning"],
        answer: "Using fluid containers"
    },
    {
        id: 109,
        question: "What is the advantage of using Bootstrap’s precompiled feature?",
        options: ["Faster server response", "Easier debugging", "Quicker deployment", "Enhanced security"],
        answer: "Quicker deployment"
    },
    {
        id: 110,
        question: "Which Bootstrap feature provides the ability to hide or show content based on screen size?",
        options: ["Data-binding", "Responsive utilities", "Ajax components", "None of the above"],
        answer: "Responsive utilities"
    },
    {
        id: 111,
        question: "If 5 men or 7 women can complete a piece of work in 10 days, how many days will 10 men and 14 women take to complete the same work?",
        options: ["5 days", "10 days", "15 days", "20 days"],
        answer: "5 days"
    },
    {
        id: 112,
        question: "Variables declared with let are:",
        options: ["Function-scoped", "Block-scoped", "Globally scoped always", "Hoisted and initialized with undefined"],
        answer: "Block-scoped"
    },
    {
        id: 113,
        question: "Which method is used to convert an object into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "toString()", "Object.stringify()"],
        answer: "JSON.stringify()"
    },
    {
        id: 114,
        question: "Which statement is true about const in JavaScript?",
        options: ["const variables cannot be reassigned", "const objects cannot have their properties modified", "const is function-scoped", "const variables are hoisted with initialization"],
        answer: "const variables cannot be reassigned"
    },
    {
        id: 115,
        question: "What will be the output?\nvar x = 5;\n(function() { console.log(x); var x = 10; })();",
        options: ["5", "10", "undefined", "ReferenceError"],
        answer: "undefined"
    },
    {
        id: 116,
        question: "What is currying in JavaScript?",
        options: ["Breaking a function into nested functions that take one argument each", "Chaining promises together", "Using arrow functions only", "Loop optimization"],
        answer: "Breaking a function into nested functions that take one argument each"
    },
    {
        id: 117,
        question: "Which statement is correct?",
        options: ["for...in iterates over values in an array", "for...of iterates over object keys", "for...in iterates over object keys", "Both A & B"],
        answer: "for...in iterates over object keys"
    },
    {
        id: 118,
        question: "What is the output?\nconst arr = [1, 2, 3]; const copy = arr; copy.push(4); console.log(arr);",
        options: ["[1, 2, 3]", "[1, 2, 3, 4]", "Error", "undefined"],
        answer: "[1, 2, 3, 4]"
    },
    {
        id: 119,
        question: "The average of 5 consecutive even numbers is 24. What is the largest number?",
        options: ["26", "28", "30", "32"],
        answer: "30"
    },
    {
        id: 120,
        question: "What does Promise.resolve(5) return?",
        options: ["5", "Promise with value 5", "undefined", "Error"],
        answer: "Promise with value 5"
    },
    {
        id: 121,
        question: "What is the output?\nasync function foo() { return 10; } foo().then(console.log);",
        options: ["10", "Promise {10}", "undefined", "Error"],
        answer: "10"
    },
    {
        id: 122,
        question: "Which operator is used to compare both value and type?",
        options: ["==", "=", "===", ":="],
        answer: "==="
    },
    {
        id: 123,
        question: "What will this code print?\nconsole.log(2 + \"2\" - 2);",
        options: ["\"22\"", "20", "0", "NaN"],
        answer: "20"
    },
    {
        id: 124,
        question: "Which of the following is true about async/await?",
        options: ["await can be used only inside async function", "await blocks execution completely", "async automatically retries failed promises", "async makes a function synchronous"],
        answer: "await can be used only inside async function"
    },
    {
        id: 125,
        question: "Which of these can be used to define an Immediately Invoked Function Expression (IIFE)?",
        options: ["(function() {})();", "function() {}();", "function myFunc() {};", "None"],
        answer: "(function() {})();"
    },
    {
        id: 126,
        question: "A man spends 1/3 of his salary on rent, 1/5 on food, and the rest saves ₹2000. What is his salary?",
        options: ["₹3000", "₹6000", "₹7500", "₹9000"],
        answer: "₹7500"
    },
    {
        id: 127,
        question: "A train 180 m long passes a pole in 18 seconds. What is the speed of the train in km/h?",
        options: ["32 km/h", "36 km/h", "40 km/h", "50 km/h"],
        answer: "36 km/h"
    },
    {
        id: 128,
        question: `What will be logged?
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}`,
        options: ["0 1 2", "3 3 3", "0 0 0", "Error"],
        answer: "3 3 3"
    },
    {
        id: 129,
        question: "What is the result of typeof null in JavaScript?",
        options: ["object", "null", "undefined", "number"],
        answer: "object"
    },
    {
        id: 130,
        question: "Which method permanently binds a function to a given object?",
        options: ["call()", "apply()", "bind()", "attach()"],
        answer: "bind()"
    },
    {
        id: 131,
        question: "Which of the following is not a primitive data type in JavaScript?",
        options: ["String", "Object", "Number", "Boolean"],
        answer: "Object"
    },
    {
        id: 132,
        question: `What is the output?
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`,
        options: ["A B C", "A C B", "B A C", "C B A"],
        answer: "A C B"
    },
    {
        id: 133,
        question: "Which of the following is falsy in JavaScript?",
        options: ['"false"', "[]", "0", "{}"],
        answer: "0"
    },
    {
        id: 134,
        question: "If the ratio of ages of A and B is 4:5 and after 5 years it will be 5:6, then the present age of A is:",
        options: ["15 years", "20 years", "25 years", "30 years"],
        answer: "20 years"
    },
    {
        id: 135,
        question: "What is typeof NaN?",
        options: ["NaN", "undefined", "number", "object"],
        answer: "number"
    },
    {
        id: 136,
        question: `What is the output?
console.log([1, 2] + [3, 4]);`,
        options: ["[1,2,3,4]", '"1,23,4"', '"1,23,4" (string)', '"1,23,4" (joined string)'],
        answer: '"1,23,4"'
    },
    {
        id: 137,
        question: `What is the output?
const obj = { a: 1, b: 2 };
const copy = obj;
copy.a = 99;
console.log(obj.a);`,
        options: ["1", "2", "99", "undefined"],
        answer: "99"
    },
    {
        id: 138,
        question: "Which of the following is not true about arrow functions?",
        options: ["They don’t have their own this", "They cannot be used as constructors", "They support arguments object", "They provide shorter syntax"],
        answer: "They support arguments object"
    },
    {
        id: 139,
        question: "Which method returns a new array without modifying the original?",
        options: ["push()", "splice()", "slice()", "pop()"],
        answer: "slice()"
    },
    {
        id: 140,
        question: "The event loop in JavaScript is responsible for:",
        options: ["Memory allocation", "Executing async callbacks", "File I/O", "Compiling JS"],
        answer: "Executing async callbacks"
    },
    {
        id: 141,
        question: "Which keyword is used to create an object from a class?",
        options: ["create", "object", "new", "make"],
        answer: "new"
    },
    {
        id: 142,
        question: `A man points to a lady and says, "She is the daughter of my grandfather’s only son." Who is the lady?`,
        options: ["Sister", "Cousin", "Daughter", "Aunt"],
        answer: "Sister"
    },
    {
        id: 143,
        question: "Which method inside a class is automatically called when a new object is created?",
        options: ["init()", "start()", "constructor()", "begin()"],
        answer: "constructor()"
    },
    {
        id: 144,
        question: "Which statement is true about const in JavaScript?",
        options: ["const variables cannot be reassigned", "const objects cannot have their properties modified", "const is function-scoped", "const variables are hoisted with initialization"],
        answer: "const variables cannot be reassigned"
    },
    {
        id: 145,
        question: "What is a closure?",
        options: ["Function inside another function", "Function with access to outer scope even after execution", "Self-executing function", "None of the above"],
        answer: "Function with access to outer scope even after execution"
    },
    {
        id: 146,
        question: "Which statement is correct?",
        options: ["for...in iterates over values in an array", "for...of iterates over object keys", "for...in iterates over object keys", "Both a & b"],
        answer: "for...in iterates over object keys"
    },
    {
        id: 147,
        question: "Why are closures useful?",
        options: ["To create private variables", "To reuse variables outside their scope", "For data encapsulation", "All of the above"],
        answer: "All of the above"
    },
    {
        id: 148,
        question: "A train 200 m long crosses a platform 300 m long in 50 sec. Find its speed.",
        options: ["36 km/h", "72 km/h", "54 km/h", "90 km/h"],
        answer: "36 km/h"
    },
    {
        id: 149,
        question: "What is the output of the following code?\nconsole.log(10/0);",
        options: ["infinity", "10", "0", "none of the above"],
        answer: "infinity"
    },
    {
        id: 150,
        question: "What is the output of the following code?\nconsole.log(Number('abc'));",
        options: ["NaN", "0", "undefined", "none of the above"],
        answer: "NaN"
    },
    {
        id: 151,
        question: "What is the difference between function declaration and function expression?",
        options: ["Declaration is hoisted, expression is not", "Expression is hoisted, declaration is not", "Both are hoisted", "None of the above"],
        answer: "Declaration is hoisted, expression is not"
    },
    {
        id: 152,
        question: "Difference between null and undefined:",
        options: ["Both are same", "null = assigned empty value, undefined = not assigned", "undefined is object, null is primitive", "none of above"],
        answer: "null = assigned empty value, undefined = not assigned"
    },
    {
        id: 153,
        question: "Which of the following cannot be used as a constructor?",
        options: ["function declaration", "function expression", "arrow function", "none of above"],
        answer: "arrow function"
    },
    {
        id: 154,
        question: "A closure in JavaScript is:",
        options: ["A function bundled with its lexical environment", "A block of code executed immediately", "A function without return statement", "A global variable"],
        answer: "A function bundled with its lexical environment"
    },
    {
        id: 155,
        question: "Ratio of ages of A and B is 3:5. After 10 years, ratio becomes 2:3. What are their present ages?",
        options: ["15, 25", "20, 30", "30, 50", "10, 15"],
        answer: "15, 25"
    },
    {
        id: 156,
        question: "In JavaScript, objects are a collection of:",
        options: ["Values only", "Key-value pairs", "Arrays", "Functions only"],
        answer: "Key-value pairs"
    },
    {
        id: 157,
        question: "Which keyword is used to define a class in JavaScript?",
        options: ["object", "define", "class", "struct"],
        answer: "class"
    },
    {
        id: 158,
        question: "What is the default return value of a function if no return is specified?",
        options: ["0", "null", "undefined", "false"],
        answer: "undefined"
    },
    {
        id: 159,
        question: "Which operator is used to access properties of an object?",
        options: [". (dot)", "[] (brackets)", "Both a & b", ":: (scope resolution)"],
        answer: "Both a & b"
    },
    {
        id: 160,
        question: "Example of HOF in JS:",
        options: ["map()", "forEach()", "filter()", "All of the above"],
        answer: "All of the above"
    },
    {
        id: 161,
        question: "In JavaScript, a class is a:",
        options: ["Data type", "Template for creating objects", "Function", "Array"],
        answer: "Template for creating objects"
    },
    {
        id: 162,
        question: "A train 180 m long passes a pole in 12 seconds. What is its speed?",
        options: ["45 km/h", "54 km/h", "15 km/h", "60 km/h"],
        answer: "54 km/h"
    },
    {
        id: 163,
        question: "What is the output of the following code? console.log(typeof 123n);",
        options: ["error", "BigInt", "int", "number"],
        answer: "BigInt"
    },
    {
        id: 164,
        question: "How many primitive data types are there in JavaScript (ES6)?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        id: 165,
        question: "Two trains of lengths 120 m and 180 m are moving in opposite directions at speeds of 48 km/h and 42 km/h. Time to cross each other?",
        options: ["15 sec", "18 sec", "20 sec", "25 sec"],
        answer: "18 sec"
    },
    {
        id: 166,
        question: "Hoisting means:",
        options: [
            "Moving variables and functions to the top of their scope before execution",
            "Automatic type conversion",
            "Memory allocation optimization",
            "Variable binding to global scope"
        ],
        answer: "Moving variables and functions to the top of their scope before execution"
    },
    {
        id: 167,
        question: "Which keyword is used to create a child class from a parent class?",
        options: ["extends", "inherits", "super", "prototype"],
        answer: "extends"
    },
    {
        id: 168,
        question: "A Promise in JavaScript represents:",
        options: ["A future value (success/failure)", "A loop", "A variable", "A function"],
        answer: "A future value (success/failure)"
    },
    {
        id: 169,
        question: "What is the output of Boolean(\"\")?",
        options: ["true", "false", "\"\"", "undefined"],
        answer: "false"
    },
    {
        id: 170,
        question: "A higher-order function is:",
        options: [
            "A function that takes another function as an argument or returns one",
            "A loop",
            "A DOM API",
            "A special object"
        ],
        answer: "A function that takes another function as an argument or returns one"
    },
    {
        id: 171,
        question: "event.preventDefault() is used to:",
        options: ["Stop bubbling", "Stop default browser behavior", "Stop execution of script", "None"],
        answer: "Stop default browser behavior"
    },
    {
        id: 172,
        question: "The ratio of boys to girls in a class is 4:5. If there are 36 boys, how many girls?",
        options: ["40", "42", "45", "50"],
        answer: "45"
    },
    {
        id: 173,
        question: "A and B divide Rs. 1200 in the ratio 2:3. How much will A get?",
        options: ["400", "480", "500", "600"],
        answer: "480"
    },
    {
        id: 174,
        question: "Arrays in JavaScript are:",
        options: [
            "Homogeneous (only same data type)",
            "Heterogeneous (multiple data types allowed)",
            "Immutable",
            "None"
        ],
        answer: "Heterogeneous (multiple data types allowed)"
    },
    {
        id: 175,
        question: "An object in JavaScript is:",
        options: [
            "A collection of key-value pairs",
            "A primitive value",
            "Always an array",
            "Only a function"
        ],
        answer: "A collection of key-value pairs"
    },
    {
        id: 176,
        question: "What is the difference between let and const?",
        options: [
            "const values cannot be reassigned",
            "let is hoisted but const is not",
            "const is always global",
            "Both a and b"
        ],
        answer: "Both a and b"
    },
    {
        id: 177,
        question: "Async functions always return:",
        options: ["A Promise", "A callback", "Undefined", "A string"],
        answer: "A Promise"
    },
    {
        id: 178,
        question: "JavaScript is a ___ typed language.",
        options: ["Strongly", "Loosely (dynamically)", "Statically", "None"],
        answer: "Loosely (dynamically)"
    },
    {
        id: 179,
        question: "The ratio of speeds of two cars is 3:4. If the first covers 120 km, the second will cover:",
        options: ["150 km", "160 km", "180 km", "200 km"],
        answer: "160 km"
    },
    {
        id: 180,
        question: "parseInt(\"10px\") will return:",
        options: ["10", "NaN", "\"10\"", "0"],
        answer: "10"
    },
    {
        id: 181,
        question: "Array.isArray({}) will return:",
        options: ["true", "false", "undefined", "NaN"],
        answer: "false"
    },
    {
        id: 182,
        question: "The ratio of two numbers is 7:11. Their sum is 72. The numbers are:",
        options: ["21 and 51", "28 and 44", "18 and 54", "24 and 48"],
        answer: "28 and 44"
    },
    {
        id: 183,
        question: "Which method handles errors in promises?",
        options: ["then()", "finally()", "catch()", "error()"],
        answer: "catch()"
    },
    {
        id: 184,
        question: "Arrow functions differ from regular functions because:",
        options: ["They have no this binding", "They cannot be constructors", "They are shorter syntax", "All of the above"],
        answer: "All of the above"
    },
    {
        id: 185,
        question: "Which array method checks if every element satisfies a condition?",
        options: ["map()", "filter()", "every()", "some()"],
        answer: "every()"
    },
    {
        id: 186,
        question: "\"use strict\"; in JavaScript means:",
        options: [
            "Strict mode applied (no silent errors)",
            "Code runs faster",
            "Automatic type conversion allowed",
            "Variables hoist automatically"
        ],
        answer: "Strict mode applied (no silent errors)"
    },
    {
        id: 187,
        question: "The delete operator is used for:",
        options: ["Deleting variables", "Deleting object properties", "Removing arrays", "Stopping functions"],
        answer: "Deleting object properties"
    },
    {
        id: 188,
        question: "Which is NOT a state of Promise?",
        options: ["pending", "resolved", "rejected", "executed"],
        answer: "executed"
    },
    {
        id: 189,
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "const", "Both b and c"],
        answer: "Both b and c"
    },
    {
        id: 190,
        question: "Which of these is NOT a primitive data type?",
        options: ["Boolean", "String", "Object", "Number"],
        answer: "Object"
    },
    {
        id: 191,
        question: "Block scope applies to which declarations?",
        options: ["var", "let", "const", "Both b and c"],
        answer: "Both b and c"
    },
    {
        id: 192,
        question: "The ratio of ages of A and B is 3:5. If A is 15 years old, how old is B?",
        options: ["20", "25", "30", "35"],
        answer: "25"
    },
    {
        id: 193,
        question: "typeof null in JavaScript returns:",
        options: ["\"null\"", "\"object\"", "\"undefined\"", "\"NaN\""],
        answer: "\"object\""
    },
    {
        id: 194,
        question: "Which function checks if a value is NaN?",
        options: ["isNaN()", "Number.isNaN()", "both a and b", "parseNaN()"],
        answer: "both a and b"
    },
    {
        id: 195,
        question: "Which function executes continuously with a fixed delay?",
        options: ["setTimeout", "setInterval", "delay()", "repeat()"],
        answer: "setInterval"
    },
    {
        id: 196,
        question: "Which function converts a string to integer?",
        options: ["parseInt()", "parseFloat()", "Number()", "Both A & C"],
        answer: "Both A & C"
    },
    {
        id: 197,
        question: "The querySelectorAll() method returns:",
        options: ["Single element", "Array", "NodeList", "Object"],
        answer: "NodeList"
    },
    {
        id: 198,
        question: "What is the correct HTML5 doctype declaration?",
        options: ["<!DOCTYPE html5>", "<!DOCTYPE HTML PUBLIC>", "<!DOCTYPE html>", "<!html>"],
        answer: "<!DOCTYPE html>"
    },
    {
        id: 199,
        question: "Which attribute is used to specify an image source in HTML?",
        options: ["href", "src", "link", "data"],
        answer: "src"
    },
    {
        id: 200,
        question: "Which of the following best describes the Box Model in CSS?",
        options: [
            "A way to create boxes using div",
            "A model that describes different HTML versions",
            "A concept used to layout elements using margin, border, padding, and content",
            "A Flexbox structure"
        ],
        answer: "A concept used to layout elements using margin, border, padding, and content"
    },
    {
        id: 201,
        question: "What does the z-index property in CSS control?",
        options: ["Background color", "Stacking order", "Font weight", "Flex direction"],
        answer: "Stacking order"
    },
    {
        id: 202,
        question: 'What does the target="_blank" attribute do in an anchor tag?',
        options: [
            "Opens the link in the same tab",
            "Opens the link in a new tab or window",
            "Makes the link download automatically",
            "Scrolls to the top of the page"
        ],
        answer: "Opens the link in a new tab or window"
    },
    {
        id: 203,
        question: "Which one is a semantic tag introduced in HTML5?",
        options: ["<div>", "<header>", "<br>", "<font>"],
        answer: "<header>"
    },
    {
        id: 204,
        question: "What does display: flex; do?",
        options: [
            "Hides an element",
            "Makes the container use Flexbox layout",
            "Makes text bold",
            "Floats elements left"
        ],
        answer: "Makes the container use Flexbox layout"
    },
    {
        id: 205,
        question: "What does the <meta charset='UTF-8'> tag do?",
        options: [
            "Sets the font to UTF",
            "Sets the page's character encoding",
            "Loads UTF styles",
            "Nothing"
        ],
        answer: "Sets the page's character encoding"
    },
    {
        id: 206,
        question: "Which class is used to create a responsive row in Bootstrap?",
        options: [".grid-row", ".container", ".row", ".grid-container"],
        answer: ".row"
    },
    {
        id: 207,
        question: "What is the next number in the series: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        answer: "28"
    },
    {
        id: 208,
        question: "Which unit is relative to the font-size of the element?",
        options: ["px", "em", "%", "rem"],
        answer: "em"
    },
    {
        id: 209,
        question: "Which element is used to embed video in HTML5?",
        options: ["<media>", "<video>", "<source>", "<iframe>"],
        answer: "<video>"
    },
    {
        id: 210,
        question: "What is the default behavior of a block-level element?",
        options: [
            "It only occupies the space of its content",
            "It starts on a new line and takes up the full width",
            "It stays inline with other elements",
            "It floats to the right"
        ],
        answer: "It starts on a new line and takes up the full width"
    },
    {
        id: 211,
        question: "Which CSS property changes the text color?",
        options: ["background-color", "text-color", "font-color", "color"],
        answer: "color"
    },
    {
        id: 212,
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<a>", "<link>", "<href>", "<nav>"],
        answer: "<a>"
    },
    {
        id: 213,
        question: "What is 25% of 480?",
        options: ["120", "100", "140", "130"],
        answer: "120"
    },
    {
        id: 214,
        question: "A man buys an article for ₹240 and sells it for ₹300. Find the profit percentage.",
        options: ["20%", "22.5%", "25%", "30%"],
        answer: "25%"
    },
    {
        id: 215,
        question: "What does the position: relative; do in CSS?",
        options: [
            "Removes the element from the document",
            "Fixes element to screen",
            "Positions relative to its normal position",
            "Makes it float"
        ],
        answer: "Positions relative to its normal position"
    },
    {
        id: 216,
        question: "Which tag is used to define a client-side script in HTML?",
        options: ["<script>", "<style>", "<meta>", "<code>"],
        answer: "<script>"
    },
    {
        id: 217,
        question: "Which of these tags is a metadata tag in HTML?",
        options: ["<script>", "<link>", "<meta>", "<title>"],
        answer: "<meta>"
    },
    {
        id: 218,
        question: "Which CSS layout system provides two-dimensional control (rows and columns)?",
        options: ["Flexbox", "Grid", "Float", "Inline-block"],
        answer: "Grid"
    },
    {
        id: 219,
        question: "If the ratio of boys to girls in a class is 4:5 and there are 36 boys, how many girls are there?",
        options: ["45", "40", "30", "48"],
        answer: "45"
    },
    {
        id: 220,
        question: "Which CSS Grid property defines the number of columns?",
        options: ["grid-template-rows", "grid-columns", "grid-template-columns", "columns"],
        answer: "grid-template-columns"
    },
    {
        id: 221,
        question: "Which Bootstrap class makes a button primary-colored?",
        options: ["btn-main", "btn-default", "btn-primary", "btn-blue"],
        answer: "btn-primary"
    },
    {
        id: 222,
        question: "Which of the following is a void element in HTML?",
        options: ["<div>", "<img>", "<p>", "<span>"],
        answer: "<img>"
    },
    {
        id: 223,
        question: "How many ways can CSS be added to a project?",
        options: ["1", "2", "3", "4"],
        answer: "3"
    },
    {
        id: 224,
        question: "What is the Bootstrap Grid System based on?",
        options: ["JavaScript", "Tables", "Rows and Columns (12-column layout)", "CSS Flexbox only"],
        answer: "Rows and Columns (12-column layout)"
    },
    {
        id: 225,
        question: "What is a major difference between HTML4 and HTML5?",
        options: [
            "HTML5 doesn’t support JavaScript",
            "HTML5 uses XHTML rules",
            "HTML5 introduces semantic elements like <article>, <section>, etc.",
            "HTML4 supports video playback"
        ],
        answer: "HTML5 introduces semantic elements like <article>, <section>, etc."
    },
    {
        id: 226,
        question: "A train running at 60 km/h covers a distance in 4 hours. What is the distance?",
        options: ["180 km", "200 km", "240 km", "260 km"],
        answer: "240 km"
    },
    {
        id: 227,
        question: "If 5 pens cost ₹75, how many pens can be bought for ₹300?",
        options: ["10", "15", "20", "25"],
        answer: "20"
    }
];


// Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const timeText = document.getElementById("time");
const questionNumber = document.getElementById("question-number");
const scoreText = document.getElementById("score");

// Variables
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 12;

// Start Quiz
startBtn.onclick = () => {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
};

// Restart Quiz
restartBtn.onclick = () => {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
    currentQuestion = 0;
    score = 0;
};

// Next Question
nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};

// Show Question
const showQuestion = () => {
    resetState();
    let q = questions[currentQuestion];
    questionText.textContent = q.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

    q.options.forEach(opt => {
        let btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => {
            clearInterval(timer);
            checkAnswer(btn, q.answer);
        };
        optionsBox.appendChild(btn);
    });

    startTimer();
};

// Check Answer
const checkAnswer = (button, correctAnswer) => {
    let optionButtons = optionsBox.querySelectorAll("button");

    if (button.textContent === correctAnswer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        optionButtons.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    optionButtons.forEach(btn => btn.disabled = true);

    // Auto-next after 1s
    setTimeout(() => {
        nextBtn.click();
    }, 1000);
};

// Timer
const startTimer = () => {
    timer = setInterval(() => {
        timeLeft--;
        timeText.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeOut();
        }
    }, 1000);
};

// Timeout
const timeOut = () => {
    let q = questions[currentQuestion];
    let optionButtons = optionsBox.querySelectorAll("button");

    optionButtons.forEach(btn => {
        if (btn.textContent === q.answer) {
            btn.classList.add("correct");
        }
        btn.disabled = true;
    });

    setTimeout(() => {
        nextBtn.click();
    }, 1000);
};

// Reset state
const resetState = () => {
    clearInterval(timer);
    timeLeft = 15;
    timeText.textContent = timeLeft;
    optionsBox.innerHTML = "";
};

// Show Result
const showResult = () => {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;
};
