import {config} from 'dotenv-safe';

const env = config();

if (env.error) {
    throw env.error;
}

const parsed = env.parsed ?? {
    SERVER_PORT: 3000
};

export default parsed;
