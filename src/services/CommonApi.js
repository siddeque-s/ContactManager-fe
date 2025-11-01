import axios from "axios";

 const commonApi = async (method, url, reqBody) => {
  let objConf = {
    method: method,
    url: url,
    data: reqBody,
  };
  return await axios(objConf)
    .then((elm) => {
      return elm;
    })
    .catch((error) => {
      return error;
    });
};


export default commonApi