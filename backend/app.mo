import Debug "mo:base/Debug";
import Time "mo:base/Time";
import List "mo:base/List";
import Timer "mo:base/Timer";

actor ReminderApp {

  type ActivityType = {
    #Meeting;
    #Exercise;
    #Study;
    Other: Text;
  };

  type Activity = {
    id: Nat;
    name: Text;
    kind: ActivityType;
    time: Time.Time;
    notified: Bool;
  };

  var nextId : Nat = 0;
  var activities : List.List<Activity> = List.nil<Activity>();

  // Tambah kegiatan baru
  public func addActivity(name: Text, kind: ActivityType, time: Time.Time) : async Nat {
    let newActivity : Activity = {
      id = nextId;
      name = name;
      kind = kind;
      time = time;
      notified = false;
    };
    activities := List.push(newActivity, activities);
    nextId += 1;
    Debug.print("Added activity: "  # name);
    return newActivity.id;
  };

  // Lihat semua kegiatan
  public query func getActivities() : async [Activity] {
    List.toArray(activities);
  };

  // Cek kegiatan dan beri notifikasi jika waktunya telah tiba
  private func checkReminders() : async () {
    let now = Time.now();
    var updatedList : List.List<Activity> = List.nil();
    for (activity in List.toArray(activities)) {
      if (!activity.notified and activity.time <= now) {
        Debug.print("🔔 Reminder: " # activity.name # " (ID: " # Nat.toText(activity.id) # ")");
        updatedList := List.push({
          id = activity.id;
          name = activity.name;
          kind = activity.kind;
          time = activity.time;
          notified = true;
        }, updatedList);
      } else {
        updatedList := List.push(activity, updatedList);
      }
    };
    activities := updatedList;
  };

  // Inisialisasi timer untuk cek reminder setiap 10 detik
  ignore Timer.recurringTimer(
    #seconds(10),
    func () : async () {
      await checkReminders();
    }
  );

};
