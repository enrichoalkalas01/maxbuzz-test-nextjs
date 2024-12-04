import Axios from "axios";

export const getDetailData = async ({ id = null }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/products/${id}`,
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
        };

        let getData = await Axios(config);
        return getData.data.data;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};

export const getListData = async ({ query, page = 1, size = 5 }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/products/?page=${page}&size=${size}&query=${query}`,
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
        };

        let getData = await Axios(config);
        return getData.data;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};

export const createData = async ({ data = {} }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/products/create`,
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

export const updateData = async ({ data = {}, id = null }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/products/${id}`,
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
            data: JSON.stringify(data),
        };

        let updateData = await Axios(config);
        return updateData.data;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};

export const deleteData = async ({ data = {}, id = null }) => {
    try {
        let config = {
            url: `http://127.0.0.1:8000/api/products/${id}`,
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: "",
            },
        };

        let deleteData = await Axios(config);
        return true;
    } catch (error) {
        throw {
            name: "Error",
            status: error.status || 500,
            message: error.response.data.message || error.message,
        };
    }
};
