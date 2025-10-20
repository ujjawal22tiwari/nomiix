const jwt = require('jsonwebtoken');
const User = require("../Model/userModel");
const Token = require("../Model/tokenModel");
const Account = require("../Model/accountModel");



const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,

    })

}

const createSendToken = (user, statusCode, req, res) => {
    const token = signToken(user._id);

    res.cookie("jwt", token, {
        expires: new DataTransfer(
            Date.now() + process.env.JWT_EXPIRES_IN * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,
        secure: req.secure || req.headers["x-forwarded-proto"] === "https",
    });

    user.password = undefined;

    res.status(satausCode).json({
        status: "success",
        token,
        data: {
            user,
        },
    });

};

exports.signUp = async (req, res, next) => {
    const newuser = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm,

        address: req.body.address,
        private_key: req.body.private_key,
        mnemonice: req.body.mnemonice,

    });

    createSendToken(newuser, 201, req, res);
};


exports.login = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400).json({
            status: "fail",
            message: "please provide email and password",
        });
    };

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.correctPassword(password, user.password))) {
        res.status(401).json({
            status: "fail",
            message: "Incorrect email or passsword",
        });
    };

    createSendToken(user, 200, req, res);


};



exports.allToken = async (req, res, next) => {
    const tokens = await Token.find();

    res.status(200).json({
        status: "success",
        data: {
            tokens,
        },

    });
};


exports.addToken = async (req, res, next) => {
    const createTokens = await Token.create({
        name: req.body.name,
        address: req.body.address,
        Symbol: req.body.Symbol,
    });

    res.status(201).json({
        status: "success",
        data: {
            createTokens,
        },

    });
};




exports.addAccount = async (req, res, next) => {
    const accounts = await Account.find();

    res.status(200).json({
        status: "success",
        data: {
            accounts,
        },

    });
};






exports.createAccount = async (req, res, next) => {
    const account = await Account.create({
        private_key: req.body.private_key,
        address: req.body.address,

    });

    res.status(201).json({
        status: "success",
        data: {
            account,
        },

    });
};