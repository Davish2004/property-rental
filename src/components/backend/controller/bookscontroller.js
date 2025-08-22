const express = require("express");
const books = require("../models/booksSchema");

const register = async (req, res) => 
{
    let inputdata = req.body;
    if(!inputdata.name || !inputdata.Author){
        return res.json({
            status:400,
            message:"Book name and Author Name are required"
        })
    }
    else{
        try{
            const name=inputdata.name;
            const nameExist=await books.findOne({name:name});
            if(nameExist || AuthorExist){
                res.json({
                    status:409,
                    message:"Book already exist"
                })
            }
            else{
                const data=await books.create(inputdata);
                res.json({
                    status:200,
                    message:"data inserted",
                    data:data
                });
                console.log(data);
            }
        }
        catch(err)
        {
            console.log(err);
        }
}
}
const delete_book = async (req, res) => {
    try {
      //const userdata = req.body;
      const id = req.params_id;
      const deletebook = books.findByIdAndDelete(id);
      if (!deleteuser) {
        res.json({
          status: 404,
          message: "User deleted",
        });
      } else {
        res.json({
          status: 200,
          message: "User deleted",
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getbooks = async (req, res) => {
    try {
      const userdata = await books.find();
      res.json({
        status: 200,
        message: "Books list",
        data: userdata,
      });
    } catch (err) {
      console.log(err);
    }
  };
  const findbook = async (req, res) => {
    try {
      const userdata = req.body;
      const data = await books.findOne({ name: userdata.name });
      if (!data) {
        res.json({
          status: 200,
          message: "data not found",
          data: data
        });
      } else {
        res.json({
          status: 200,
          message: "data found",
          data: data,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  module.exports = {register,delete_book,findbook,getbooks};