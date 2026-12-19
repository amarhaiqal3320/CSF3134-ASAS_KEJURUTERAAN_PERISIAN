%% System Boundary
subgraph SnapFix ["Snap & Fix: UMT Campus Safety Platform"]
    UC1(["Log In with UMT Account"])
    UC2(["Snap & Submit Hazard Report"])
    UC3(["Track Report Status"])
    UC4(["View Campus Safety Alerts"])
    UC5(["Access Emergency Contacts"])
    UC6(["Review & Verify Reports"])
    UC7(["Assign Report to Maintenance"])
    UC8(["Post Campus Safety Alerts"])
    UC9(["Update Repair Status & Upload Proof"])
end

%% Student / Staff relationships
Student --- UC1
Student --- UC2
Student --- UC3
Student --- UC4
Student --- UC5

%% Admin relationships
Admin --- UC1
Admin --- UC6
Admin --- UC7
Admin --- UC8

%% Maintenance relationships
Maint --- UC1
Maint --- UC9
