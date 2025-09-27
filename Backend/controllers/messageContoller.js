import { Conversation } from "../models/conversationModel.js";
import { Message } from "../models/messageModel.js";
import { io } from "../Socket/socket.js";
import { getReceiverSocketId } from "../Socket/socket.js";

export const sendMessage = async (req, res) => {
  try {
    // senderId should come from middleware or body
    const senderId = req.id; 
    const receiverId = req.params.id;
    const {message} = req.body;

    // find conversation between two users
    let gotConversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    // if not found, create new conversation
    if (!gotConversation) {
      gotConversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    // create new message
    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
    });

    // push into conversation
    if (newMessage) {
      gotConversation.messages.push(newMessage._id);
       
    };
    // await gotConversation.save();
    // await newMessage.save();
    await Promise.all([gotConversation.save(), newMessage.save()]);

    // socket io
    const receiverSocketId = getReceiverSocketId(receiverId);
    if(receiverSocketId){
      io.to(receiverSocketId).emit("newMessage",newMessage);
    }

    // success response
    return res.status(200).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    return res.status(400).json({
      success: false,
      message: "Message not sent successfully",
    });
  }
};


export const getMessage = async (req, res)=>{
    try {
        const receiverId = req.params.id;
        const senderId = req.id;
        const conversation = await Conversation.findOne({
            participants:{$all : [senderId,receiverId]}
        }).populate("messages");
        // console.log("conversation detail", conversation);

        return res.status(200).json({
            success:true,
            message:"Message received Successfully",
            data:conversation
        })
    } catch (error) {
        console.log(error);
        return res.status(400).json({
            success:false,
            message:"Message not received"
        })
    }
}
