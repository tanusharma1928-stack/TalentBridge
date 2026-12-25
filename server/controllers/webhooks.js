import { Webhook } from "svix"
import User from "../models/User.js"

// API Controller Function to Manage Clerk User with database
export const clerkWebhooks = async (req, res) => {
    try {

        //Create a Svix instance with clerk webhook secret
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

         const payload = req.body 
         console.log("Is Buffer:", Buffer.isBuffer(payload))

        //Verifying Headers
        // await whook.verify(payload, {
        //     "svix-id": req.headers["svix-id"],
        //     "svix-timestamp": req.headers["svix-timestamp"],
        //     "svix-signature": req.headers["svix-signature"]
        // })
const evt = whook.verify(payload, {
    "svix-id": req.headers["svix-id"],
    "svix-timestamp": req.headers["svix-timestamp"],
    "svix-signature": req.headers["svix-signature"]
})
        // Getting Data from request body
        // const { data, type } = JSON.parse(payload.toString())
        const { data, type } = evt

        //Switch Cases fro different Events
        switch (type) {
            case 'user.created': {

                const userData = {
                    _id: data.id,
                    email: data.email_addresses[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url,
                    resume: ''
                }
                await User.create(userData)
               return res.status(200).json({ success: true })
              
            }

            case 'user.updated': {
                const userData = {

                    email: data.email_addresses[0].email_address,
                    //name: data.first_name + " " + data.last_name,
                      name: `${data.first_name || ''} ${data.last_name || ''}`.trim(),
                    image: data.image_url,

                }
                await User.findByIdAndUpdate(data.id, userData)
                 return res.status(200).json({ success: true })
                // res.json({})
                // break;
            }

            case 'user.deleted': {
                await User.findByIdAndDelete(data.id)
                return res.status(200).json({ success: true })
                // res.json({})
                // break;
            }
            default:
                 return res.status(200).json({ success: true })
                // break;
        }

    } catch (error) {
        // console.log(error.message);
        // res.json({ success: false, message: 'Webhooks Error'
             console.error("Webhook Error:", error)
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}