const connection = require("../config/db");
const bcrypt = require("bcrypt");

const signup = async(req, res) => {
    const {
        name, dob, email, phone, password
    } = req.body;

    const checkEmailQuery = "SELECT * from users where email = ?";
    connection.query(checkEmailQuery, [email], async(err, results) => {
        if(err){
            return res.status(500).json({
                message : "Database Error"
            });
        }
        if(results.length > 0){
            return res.status(400).json({
                message: "Email already registered"
            });
        }
        try{
            const hashedPassword = await bcrypt.hash(password, 10);
            const insertQuery = `INSERT INTO users (name, dob, email, phone, password) VALUES (?, ?, ?, ?, ?)`;
            connection.query(
                insertQuery,
                [
                    name, dob, email, phone, hashedPassword
                ],
                (err, result) => {
                    if(err){
                        return res.status(500).json({
                            message : "Insert failed"
                        });
                    }
                    return res.status(201).json({
                        message : "User registered successfully"
                    });
                }
            );
        }catch(error){
            return res.status(500).json({
                message : "Hashing failed"
            });
        }
    });
    
};

const login = (req, res) => {
    const { email, password } = req.body;
    const findUserQuery = "Select * from users where email = ?";

    connection.query(
        findUserQuery,
        [email],
        (err, results) => {
            if(err){
                return res.status(500).json({
                    message : "Database Error"
                });
            }

            if(results.length === 0){
                return res.status(404).json({
                    message : "User not found"
                });
            }
            const user = results[0];

            bcrypt.compare(
                password, user.password,
                (err, isMatch) => {
                    if(err){
                        return res.status(500).json({
                            message : "Login Error"
                        });
                    }

                    if(!isMatch){
                        return res.status(401).json({
                            message : "Invalid Password"
                        });
                    }

                    return res.status(200).json({
                        message : "Login Successful",
                        user: {
                            id: user.id,
                            name: user.name,
                            email: user.email
                        }
                    });
                }
            )
        }
    );
};
module.exports = {
    signup, login
};