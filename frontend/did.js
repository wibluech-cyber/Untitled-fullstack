export const idlFactory = ({ IDL }) => {
  const ActivityType = IDL.Variant({
    'Meeting': IDL.Null,
    'Exercise': IDL.Null,
    'Study': IDL.Null,
    'Other': IDL.Text,
  });

  const Activity = IDL.Record({
    id: IDL.Nat,
    name: IDL.Text,
    kind: ActivityType,
    time: IDL.Int,
    notified: IDL.Bool,
  });

  return IDL.Service({
    'addActivity': IDL.Func([IDL.Text, ActivityType, IDL.Int], [IDL.Nat], []),
    'getActivities': IDL.Func([], [IDL.Vec(Activity)], ['query']),
  });
};
export const canisterId = "YOUR_CANISTER_ID_HERE"; // ganti dengan ID canister kamu
