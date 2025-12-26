
const getHome = (req, res) => {
    res.json({
        message: "Welcome to My First Express Server!",
        status: "success",
        data: null
    });
};

const getAbout = (req, res) => {
    res.json({
        message: "About My Server",
        description: "This server was built by Hermela as a learning project",
        status: "success"
    });
};


const getContact = (req, res) => {
    res.json({
        message: "Contact Information",
        email: "hermelagere943@mail.com",
        github: "https://github.com/Delu123-mi",
        linkedin:"https://www.linkedin.com/in/hermela-g-2369663a2/",
        phone: "0939767418",
        status: "success"
    });
};


const getCurrentTime = (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    const currentDate = new Date().toDateString();
    
    res.json({
        message: "Current server time",
        time: currentTime,
        date: currentDate,
        timestamp: Date.now(),
        status: "success"
    });
};

const echoJson = (req, res) => {
   
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Please send JSON data in the request body",
            example: '{"name": "John", "age": 25}',
            status: "error"
        });
    }
    
    res.json({
        message: "Here's your data back!",
        receivedData: req.body,
        status: "success"
    });
};

module.exports = {
    getHome,
    getAbout,
    getContact,
    getCurrentTime,
    echoJson
};
