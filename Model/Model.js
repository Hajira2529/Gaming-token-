import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const gameSchema = new mongoose.Schema({
    gameCharacter: {
        type: String,
        required: true
    },
    gameID: {
        type: String,
        required: true,
        unique: true
    },
    gameMailid: {
        type: String,
        required: true,
        unique: true
    },
    gamePassword: {
        type: String,
        required: true
    },
    gamePower: {
        type: String,
        required: true
    }
},{
    timestamps: true
})

gameSchema.pre("save", async function() {
    if(this.isModified(this.gamePassword)){
        return;
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.gamePassword = await bcrypt.hash(this.gamePassword,salt)
        return
    } catch (error) {
        throw error
    }
})

gameSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password,this.gamePassword);
}

const gameDetails = mongoose.model("gamerdetails",gameSchema)
export default gameDetails