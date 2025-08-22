const express = require("express");
const user = require("../models/userSchema");
const mail=require("../helpers/sendmail");

/*const register=(req,res)=>{
  let inputdata=req.body;
    const data= user.create(inputdata);
    res.json({
        status:200,
        message:'data inserted',
        data:data
    });
  console.log(data);
}
*/

/*
const register=async(req,res)=>{
  let inputdata=req.body;
    const data=await user.create(inputdata);
    res.json({
        status:200,
        message:'data inserted',
        data:data
    });
  console.log(data);
}
*/

const register = async (req, res) => {
  let inputdata = req.body;
  if (!inputdata.mobile_number || !inputdata.email) {
    return res
      .status(400)
      .json({ status: 400, message: "mobile number and email are required" });
  } else {
    try {
      const email = inputdata.email;
      const mobile_number = inputdata.mobile_number;
      const emailExist = await user.findOne({ email: email });
      const mobileExist = await user.findOne({ mobile_number: mobile_number });
      if (emailExist || mobileExist) {
        res.json({
          status: 409,
          message: "User already exist",
        });
      } else {
        const data = await user.create(inputdata);
        res.json({
          status: 200,
          message: "data inserted",
          data: data,
        });
        mail.SendInvoiceMail(email);
        console.log(data);
      }
    } catch (err) {
      console.log(err);
      res.send(err);
    }
  }
};
const login = (req, res) => {
  let inputdata = req.body;
  console.log(inputdata);
  res.send(inputdata);
};

/*const delete_user = async (req, res) => {
  try {
    const userdata = req.body;
    await user.deleteOne(userdata);
    res.json({
      status: 200,
      message: "User deleted",
    });
  } catch (err) {
    console.log(err);
  }
};
*/

const delete_user = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteuser =await user.findByIdAndDelete(id);
    if (!deleteuser) {
      res.json({
        status: 404,
        message: "error",
      });
    } else {
      res.json({
        status: 200,
        message: "user deleted",
      });
    }
  } catch (err) {
    console.log(err);
  }
};

const getuser = async (req, res) => {
  try {
    const userdata = await user.find();
    res.json({
      status: 200,
      message: "User data list",
      data: userdata,
    });
  } catch (err) {
    console.log(err);
  }
};
const finduser = async (req, res) => {
  try {
    const userdata = req.body;
    const data = await user.findOne({ email: userdata.email });
    if (!data) {
      res.json({
        status: 200,
        message: "data not found",
        data: data,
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
const update_user = async (req, res) => {
  const id = req.params.id;
  const userdata = req.body;
  if (!id || !userdata) {
    res.json({
      status: 400,
      message: "invalid request",
      data: Null,
    });
  } else {
    try {
      const data = await user.findByIdAndUpdate(id, userdata, { new: true });
      if (data) {
        res.json({
          status: 200,
          message: "data updated",
          data: data,
        });
      } else {
        res.json({
          status: 200,
          message: "data not updated",
          data: data,
        });
      }
    } catch (err) {
      console.log(err);
    }
  }
};

module.exports = {
  register,
  login,
  getuser,
  delete_user,
  update_user,
  finduser,
};