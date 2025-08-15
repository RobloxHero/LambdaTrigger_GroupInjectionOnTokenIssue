import { findUserByEmail } from './mongo'
exports.handler = async (event, context, callback) => {
    try {
        let users = await findUserByEmail(event.request.userAttributes.email)
        console.log(users)
        if (users > 0) {
            let groups = users[0].groups
            let response = event.request
            response.groupOverrideDetails.groupsToOverride = groups
            event.response = response
            callback(null, event)
        }
    } catch (e) {
        console.error(e)
        callback(e, null)
    }
};