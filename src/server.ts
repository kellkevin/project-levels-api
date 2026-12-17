import 'dotenv/config';
import { app } from './app';
import mongoose from 'mongoose';
/*
const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Server is running on port ${port}`));
*/

async function main() {
    const uri = process.env.MONGODB_URI;
    console.log(`Connecting to MongoDB at ${uri}`);
    
    if(!uri) throw new Error('MONGODB_URI is not defined in environment variables');

    const parsed = new URL(uri.replace('mongodb+srv://', 'https://'));
    console.log('user:', parsed.username, 'host:', parsed.host);
    console.log('password length:', decodeURIComponent(parsed.password).length);
    
    await mongoose.connect(uri);
    const port = process.env.PORT || 3000;

    app.listen(port, () => console.log(`Server is running on port ${port}`));
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});