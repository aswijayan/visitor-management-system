const connection = require("../config/db");

const addVisitor = (req, res) => {

    const {
        visitor_name,
        phone,
        email,
        company,
        purpose,
        person_to_meet,
        visit_date,
        check_in_time
    } = req.body;

    const insertQuery = `
        INSERT INTO visitors
        (
            visitor_name,
            phone,
            email,
            company,
            purpose,
            person_to_meet,
            visit_date,
            check_in_time
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(
        insertQuery,
        [
            visitor_name,
            phone,
            email,
            company,
            purpose,
            person_to_meet,
            visit_date,
            check_in_time
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to add visitor"
                });
            }

            return res.status(201).json({
                message: "Visitor added successfully"
            });

        }
    );
};

const getVisitors = (req, res) => {

    const query = "SELECT * FROM visitors ORDER BY id DESC";

    connection.query(query, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch visitors"
            });
        }

        return res.status(200).json(results);

    });
};

const updateVisitorStatus = (req, res) => {
    const id = req.params.id;
    const status = req.body.status;
    
   
    const query = `
    update visitors SET status = ? where id = ?`;
    connection.query(
        query, [status, id], (err, result) => {
            if(err){
            return res.status(500).json({
                message: "Failed to update status"
            });
        }

        return res.status(200).json({
            message: "Status updated successfully"
        });
        }
    );
};

const deleteVisitor = (req, res) => {
    const id = req.params.id;
    const query = `DELETE from visitors where id = ?`;

    connection.query(
        query, [id], (err, result) => {
            if(err){
                return res.status(500).json({
                    message: "Failed to delete visitor"
                });
            }
            return res.status(200).json({
                message: "Visitor deleted successfully"
            });
        }
    );
};

module.exports = {
    addVisitor, getVisitors, updateVisitorStatus, deleteVisitor
};