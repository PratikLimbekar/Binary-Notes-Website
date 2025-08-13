import mongoose from "mongoose";

const ChatLogsSchema = mongoose.Schema(
    {
        input: {
            type: String,
            required: true
        },

        output: {
            type: String,
            required: true
        },
    },
    {
        timestamps: true,
    }
)

const ChatLog = mongoose.model('chatlog', ChatLogsSchema);

export default ChatLog;