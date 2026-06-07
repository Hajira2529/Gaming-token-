import gameDetails from "../Model/Model.js";
import transporter from "../config/config.js";
import generateToken from "../Utility/generatetoken.js";

export const data = async (req,res) => {
    try {
        const {character,id,mailid,password,power} = req.body
        const gamedata = await gameDetails.create({
            gameCharacter: character,
            gameID: id,
            gameMailid: mailid,
            gamePassword: password,
            gamePower: power
        })
        res.status(200).json({
            message: "Gameinfo updated successfully",
            gamedata
        })
    } catch (error) {
        res.status(500).json({
            message: "500 error"
        })
    }

}

export const login = async (req,res) => {
    try {
        const {mail,password} = req.body;
        console.log("enter",mail,password)
        const user = await gameDetails.findOne({
            gameMailid: mail
        })
        console.log(user)
        if(!user) {
            res.status(404).json({
                message: "User not found"
            })
        }
        const isMatch = await user.matchPassword(password);
        console.log(isMatch)
        if(!isMatch) {
            res.status(401).json({
                message:"Invalid password"
            })
        }
        console.log("user_detials: ",user)
        const token = await generateToken(user._id);

        res.status(200).json({
            message:"Token Details",
            token
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"500 error "+error
        })
    }
}

