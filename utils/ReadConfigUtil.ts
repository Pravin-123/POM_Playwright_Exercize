import dotenv from 'dotenv';
import { error } from 'node:console';

//load the spacific .env file based on that variable
dotenv.config({path : `./env/.env.${process.env.ENV}`});
export class ConfigReader{
    static readonly url=ConfigReader.getEnv('URL'); //You can directly access the properties using the class name.
    //The readonly keyword prevents reassignment after the property has been initialized.
    static readonly user=ConfigReader.getEnv('APPUSERNAME');
    static readonly password = ConfigReader.getEnv('PASSWORD');
// static readonly address = ConfigReader.getEnv('ADDRESS');

    private static getEnv(key:string):string{
        const value=process.env[key];
        if(!value){
            throw new Error(`Environment ${key} is not available`);
        }
        return value;
    }
}
