import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import userModel from "../models/user.model";
import "dotenv/config";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      callbackURL: process.env.GOOGLE_CALLBACK_URL as string,
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        const fullName = profile.displayName;
        const googleId = profile.id;
        const avatar = profile.photos?.[0]?.value || "";

        if (!email) {
          return done(new Error("No email from Google"), undefined);
        }

        // Check if user already exists
        let user = await userModel.findOne({ email });

        if (user) {
          // Existing user — update googleId if not set
          if (!user.googleId) {
            user.googleId = googleId;
            await user.save();
          }
          return done(null, user);
        }

        // New user — create with minimal info
        user = await userModel.create({
          fullName,
          email,
          googleId,
          avatar,
          isVerified: true, // Google already verified email
          isProfileComplete: false, // must complete profile
        });

        return done(null, user);
      } catch (error: any) {
        return done(error, undefined);
      }
    },
  ),
);

export default passport;
