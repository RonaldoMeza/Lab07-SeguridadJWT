import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
dotenv.config();

export default (sequelize, Sequelize) => {
  const RefreshToken = sequelize.define("refreshToken", {
    token: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    expiryDate: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  RefreshToken.createToken = async function (user) {
    let expiredAt = new Date();
    // Default a 24 horas (86400 segundos) si no se especifica JWT_REFRESH_EXPIRATION
    const refreshExpiration = process.env.JWT_REFRESH_EXPIRATION 
      ? parseInt(process.env.JWT_REFRESH_EXPIRATION) 
      : 86400;

    expiredAt.setSeconds(expiredAt.getSeconds() + refreshExpiration);

    let _token = uuidv4();

    let refreshToken = await this.create({
      token: _token,
      userId: user.id,
      expiryDate: expiredAt.getTime(),
    });

    return refreshToken.token;
  };

  RefreshToken.verifyExpiration = (token) => {
    return token.expiryDate.getTime() < new Date().getTime();
  };

  return RefreshToken;
};