import Axios from "axios";

export const loginData = async ({ data = {} }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/auth`,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
            data: JSON.stringify(data),
        };

        let sendData = await Axios(config);
        return sendData.data;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};

export const registerData = async ({ data = {} }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/users/create`,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
            data: JSON.stringify(data),
        };

        let sendData = await Axios(config);
        return sendData.data;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};
