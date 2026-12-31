import mongoose from 'mongoose' ;
import 'dotenv/config' ;
import DB_NAME from '../constants.js' ;

import dns from 'node:dns' ;
if (dns.getServers().length === 1 && dns.getServers()[0] === '127.0.0.1') {
    dns.setServers(['8.8.8.8', '1.1.1.1']) ;
}

async function connect_DB()
{
    try
    {
        console.log("DB connection process STARTED") ;
        await mongoose.connect(process.env.MONGODB_URL+DB_NAME) ;
    }
    catch(error)
    {
        console.log("Error in connect_DB :- " + error) ;
    }
    finally
    {
        console.log("DB connection process FINISHED") ;
    }
}

export default connect_DB ;