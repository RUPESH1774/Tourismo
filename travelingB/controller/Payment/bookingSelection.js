const crypto = require("crypto");
const AddMember = require("../../Models/User/addmembers");
const Trip = require("../../Models/Admin/createtrip");

const createRequestError = (message, statusCode) =>
  Object.assign(new Error(message), { statusCode });

const getMemberIdsDigest = (memberIds) =>
  crypto
    .createHash("sha256")
    .update([...memberIds].sort().join(","))
    .digest("hex");

const getBookingSelection = async (userId, tripId, memberIds) => {
  if (!/^[a-f\d]{24}$/i.test(String(tripId || ""))) {
    throw createRequestError("A valid trip is required.", 400);
  }

  if (memberIds === undefined) {
    memberIds = [];
  }

  if (!Array.isArray(memberIds) || memberIds.length > 20) {
    throw createRequestError("Select a valid number of travelers.", 400);
  }

  const normalizedMemberIds = memberIds.map((id) => String(id));
  if (
    normalizedMemberIds.some((id) => !/^[a-f\d]{24}$/i.test(id)) ||
    new Set(normalizedMemberIds).size !== normalizedMemberIds.length
  ) {
    throw createRequestError("Traveler selection is invalid.", 400);
  }

  const trip = await Trip.findById(tripId).select(
    "tripname location country duration days nights details price",
  );
  if (!trip) {
    throw createRequestError("Trip not found.", 404);
  }

  if (normalizedMemberIds.length) {
    const members = await AddMember.find({
      _id: { $in: normalizedMemberIds },
      userid: userId,
      tripid: tripId,
    }).select("_id");

    if (members.length !== normalizedMemberIds.length) {
      throw createRequestError(
        "One or more selected travelers do not belong to this account and trip.",
        403,
      );
    }
  }

  const travelerCount = normalizedMemberIds.length + 1;
  const priceInPaise = Math.round(Number(trip.price) * 100);
  const amountInPaise = priceInPaise * travelerCount;
  if (
    !Number.isSafeInteger(priceInPaise) ||
    priceInPaise <= 0 ||
    !Number.isSafeInteger(amountInPaise)
  ) {
    throw createRequestError("Trip price is invalid.", 400);
  }

  return {
    trip,
    memberIds: normalizedMemberIds,
    travelerCount,
    amountInPaise,
    totalPrice: amountInPaise / 100,
  };
};

module.exports = {
  getBookingSelection,
  getMemberIdsDigest,
};
