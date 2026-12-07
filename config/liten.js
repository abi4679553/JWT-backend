const liten = async (app) => {
    const PORT = process.env.PORT

    try {

        if (!app) {
            console.log("app is missing!")
        }

        if (!PORT) {
            console.log("port is missing")
        }

        app.listen(PORT, () => {
            console.log(`Server is running on the port ${PORT}`);
        })
    } catch (err){
        console.log(err.message)
      
    }

};

module.exports = liten