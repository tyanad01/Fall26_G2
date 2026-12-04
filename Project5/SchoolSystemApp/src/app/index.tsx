import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";

type Field = {
  key: string;
  label: string;
  placeholder: string;
};

type SectionKey =
  | "Students"
  | "Courses"
  | "Faculty"
  | "Student-Course"
  | "Faculty-Course"
  | "Buildings";

type RecordItem = {
  id: string;
  [key: string]: string;
};

const sections: Record<
  SectionKey,
  { icon: string; description: string; fields: Field[] }
> = {
  Students: {
    icon: "🎓",
    description: "Manage student information",
    fields: [
      { key: "studentId", label: "Student ID", placeholder: "Enter student ID" },
      { key: "firstName", label: "First Name", placeholder: "Enter first name" },
      { key: "lastName", label: "Last Name", placeholder: "Enter last name" },
      { key: "email", label: "Email", placeholder: "Enter email address" },
      { key: "phone", label: "Phone", placeholder: "Enter phone number" },
      { key: "dateOfBirth", label: "Date of Birth", placeholder: "MM/DD/YYYY" },
    ],
  },
  Courses: {
    icon: "📚",
    description: "Manage academic courses",
    fields: [
      { key: "courseId", label: "Course ID", placeholder: "Enter course ID" },
      { key: "courseName", label: "Course Name", placeholder: "Enter course name" },
      { key: "courseCode", label: "Course Code", placeholder: "Enter course code" },
      { key: "credits", label: "Credits", placeholder: "Enter credit hours" },
      { key: "department", label: "Department", placeholder: "Enter department" },
      { key: "building", label: "Building / Room", placeholder: "Enter location" },
    ],
  },
  Faculty: {
    icon: "👩‍🏫",
    description: "Manage faculty information",
    fields: [
      { key: "facultyId", label: "Faculty ID", placeholder: "Enter faculty ID" },
      { key: "firstName", label: "First Name", placeholder: "Enter first name" },
      { key: "lastName", label: "Last Name", placeholder: "Enter last name" },
      { key: "email", label: "Email", placeholder: "Enter email address" },
      { key: "phone", label: "Phone", placeholder: "Enter phone number" },
      { key: "department", label: "Department", placeholder: "Enter department" },
    ],
  },
  "Student-Course": {
    icon: "📝",
    description: "Manage student course enrollment",
    fields: [
      { key: "enrollmentId", label: "Enrollment ID", placeholder: "Enter enrollment ID" },
      { key: "studentId", label: "Student ID", placeholder: "Enter student ID" },
      { key: "courseId", label: "Course ID", placeholder: "Enter course ID" },
      { key: "semester", label: "Semester", placeholder: "Enter semester" },
      { key: "year", label: "Year", placeholder: "Enter year" },
      { key: "grade", label: "Grade", placeholder: "Enter grade" },
    ],
  },
  "Faculty-Course": {
    icon: "📋",
    description: "Manage faculty course assignments",
    fields: [
      { key: "assignmentId", label: "Assignment ID", placeholder: "Enter assignment ID" },
      { key: "facultyId", label: "Faculty ID", placeholder: "Enter faculty ID" },
      { key: "courseId", label: "Course ID", placeholder: "Enter course ID" },
      { key: "semester", label: "Semester", placeholder: "Enter semester" },
      { key: "year", label: "Year", placeholder: "Enter year" },
      { key: "room", label: "Classroom", placeholder: "Enter classroom" },
    ],
  },
  Buildings: {
    icon: "🏫",
    description: "Manage campus buildings",
    fields: [
      { key: "buildingId", label: "Building ID", placeholder: "Enter building ID" },
      { key: "buildingName", label: "Building Name", placeholder: "Enter building name" },
      { key: "location", label: "Location", placeholder: "Enter location" },
      { key: "numberOfRooms", label: "Number of Rooms", placeholder: "Enter number of rooms" },
      { key: "buildingType", label: "Building Type", placeholder: "Academic, office, etc." },
      { key: "description", label: "Description", placeholder: "Enter description" },
    ],
  },
};

const sectionNames = Object.keys(sections) as SectionKey[];

const emptyRecords: Record<SectionKey, RecordItem[]> = {
  Students: [],
  Courses: [],
  Faculty: [],
  "Student-Course": [],
  "Faculty-Course": [],
  Buildings: [],
};

export default function HomeScreen() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [selected, setSelected] = useState<SectionKey | "Dashboard">(
    "Dashboard"
  );

  const [records, setRecords] = useState(emptyRecords);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");

  const currentSection =
    selected === "Dashboard" ? null : sections[selected];

  function resetForm() {
    setFormValues({});
    setEditingId(null);
    setShowForm(false);
  }

  function openAddForm() {
    if (!currentSection) return;

    const initialValues: Record<string, string> = {};
    currentSection.fields.forEach((field) => {
      initialValues[field.key] = "";
    });

    setFormValues(initialValues);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(record: RecordItem) {
    const values: Record<string, string> = {};
    Object.keys(record).forEach((key) => {
      if (key !== "id") values[key] = record[key];
    });

    setFormValues(values);
    setEditingId(record.id);
    setShowForm(true);
  }

  function saveRecord() {
    if (selected === "Dashboard") return;

    const requiredField = currentSection?.fields[0];

    if (
      requiredField &&
      !formValues[requiredField.key]?.trim()
    ) {
      Alert.alert(
        "Missing Information",
        `Please enter ${requiredField.label}.`
      );
      return;
    }

    if (selected === "Students" || selected === "Faculty") {
      if (!formValues.firstName?.trim() || !formValues.lastName?.trim()) {
        Alert.alert("Missing Information", "Please enter first and last name.");
        return;
      }
    }

    if (!editingId) {
      const newRecord: RecordItem = {
        id: Date.now().toString(),
        ...formValues,
      };

      setRecords((previous) => ({
        ...previous,
        [selected]: [...previous[selected], newRecord],
      }));

      Alert.alert("Success", "Record added successfully!");
    } else {
      setRecords((previous) => ({
        ...previous,
        [selected]: previous[selected].map((record) =>
          record.id === editingId
            ? { ...record, ...formValues }
            : record
        ),
      }));

      Alert.alert("Success", "Record updated successfully!");
    }

    resetForm();
  }

  function deleteRecord(id: string) {
    if (selected === "Dashboard") return;

    Alert.alert(
      "Delete Record",
      "Are you sure you want to delete this record?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setRecords((previous) => ({
              ...previous,
              [selected]: previous[selected].filter(
                (record) => record.id !== id
              ),
            }));
          },
        },
      ]
    );
  }

  function openSection(name: SectionKey) {
    resetForm();
    setSearch("");
    setSelected(name);
  }

  if (!loggedIn) {
    return (
      <View style={styles.loginContainer}>
        <StatusBar barStyle="dark-content" />
        <Text style={styles.logo}>♡</Text>
        <Text style={styles.loginTitle}>School System</Text>
        <Text style={styles.subtitle}>Welcome Back!</Text>
        <Text style={styles.loginDescription}>
          Sign in to manage your school information.
        </Text>

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            if (email.trim() && password.trim()) {
              setLoggedIn(true);
            } else {
              Alert.alert("Sign In", "Please enter your email and password.");
            }
          }}
        >
          <Text style={styles.primaryButtonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>School System Management</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fef6fb" />

      <View style={styles.topBar}>
        <View>
          <Text style={styles.topBarSmall}>SCHOOL MANAGEMENT</Text>
          <Text style={styles.topBarTitle}>School System ♡</Text>
        </View>
        <TouchableOpacity
          style={styles.profile}
          onPress={() =>
            Alert.alert("Account", `Signed in as ${email}`)
          }
        >
          <Text style={styles.profileText}>TD</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {selected === "Dashboard" ? (
          <>
            <Text style={styles.greeting}>Hello, Welcome! ♡</Text>
            <Text style={styles.description}>
              Manage your school information in one place.
            </Text>

            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>Your School Dashboard</Text>
              <Text style={styles.bannerDescription}>
                Stay organized. Stay connected.
              </Text>
            </View>

            <Text style={styles.sectionHeading}>Overview</Text>

            <View style={styles.overviewGrid}>
              {sectionNames.map((name) => (
                <View key={name} style={styles.overviewCard}>
                  <Text style={styles.overviewNumber}>
                    {records[name].length}
                  </Text>
                  <Text style={styles.overviewLabel}>{name}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionHeading}>School Management</Text>

            <View style={styles.grid}>
              {sectionNames.map((name) => (
                <TouchableOpacity
                  key={name}
                  style={styles.sectionCard}
                  onPress={() => openSection(name)}
                >
                  <Text style={styles.cardIcon}>{sections[name].icon}</Text>
                  <Text style={styles.cardTitle}>{name}</Text>
                  <Text style={styles.cardDescription}>
                    {sections[name].description}
                  </Text>
                  <Text style={styles.openText}>Open Section →</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                resetForm();
                setSearch("");
                setSelected("Dashboard");
              }}
            >
              <Text style={styles.backText}>← Back to Dashboard</Text>
            </TouchableOpacity>

            <Text style={styles.sectionIcon}>{currentSection?.icon}</Text>
            <Text style={styles.greeting}>{selected}</Text>
            <Text style={styles.description}>
              {currentSection?.description}
            </Text>

            <View style={styles.countCard}>
              <Text style={styles.countNumber}>
                {records[selected].length}
              </Text>
              <Text style={styles.countLabel}>Total Records</Text>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={openAddForm}
            >
              <Text style={styles.primaryButtonText}>＋ Add New Record</Text>
            </TouchableOpacity>

            {showForm && (
              <View style={styles.formCard}>
                <Text style={styles.formTitle}>
                  {editingId ? "Edit Record" : "Add New Record"}
                </Text>

                {currentSection?.fields.map((field) => (
                  <View key={field.key}>
                    <Text style={styles.label}>{field.label}</Text>
                    <TextInput
                      style={styles.input}
                      placeholder={field.placeholder}
                      placeholderTextColor="#a99ba5"
                      value={formValues[field.key] || ""}
                      onChangeText={(value) =>
                        setFormValues((previous) => ({
                          ...previous,
                          [field.key]: value,
                        }))
                      }
                      autoCapitalize="sentences"
                    />
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={saveRecord}
                >
                  <Text style={styles.primaryButtonText}>
                    {editingId ? "Save Changes" : "Add Record"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={resetForm}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.sectionHeading}>Records</Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Search records..."
              placeholderTextColor="#a99ba5"
              value={search}
              onChangeText={setSearch}
            />

            {records[selected].filter((record) =>
              Object.values(record).some((value) =>
                value.toLowerCase().includes(search.toLowerCase())
              )
            ).length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyIcon}>📂</Text>
                <Text style={styles.cardTitle}>No Records Found</Text>
                <Text style={styles.cardDescription}>
                  Add a new record to get started.
                </Text>
              </View>
            ) : (
              records[selected]
                .filter((record) =>
                  Object.values(record).some((value) =>
                    value.toLowerCase().includes(search.toLowerCase())
                  )
                )
                .map((record) => (
                  <View key={record.id} style={styles.recordCard}>
                    <Text style={styles.recordTitle}>
                      {record[
                        currentSection?.fields[1]?.key || ""
                      ] || record[currentSection?.fields[0]?.key || ""]}
                    </Text>

                    {currentSection?.fields.map((field) => (
                      <Text key={field.key} style={styles.recordDetail}>
                        {field.label}: {record[field.key] || "Not provided"}
                      </Text>
                    ))}

                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => openEditForm(record)}
                      >
                        <Text style={styles.actionText}>Edit</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => deleteRecord(record.id)}
                      >
                        <Text style={styles.actionText}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
            )}
          </>
        )}

        <TouchableOpacity
          style={styles.logout}
          onPress={() => {
            resetForm();
            setSelected("Dashboard");
            setLoggedIn(false);
          }}
        >
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.bottomText}>School System • Group 2</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#fef6fb",
    justifyContent: "center",
    padding: 28,
  },
  container: {
    flex: 1,
    backgroundColor: "#fef6fb",
  },
  content: {
    padding: 21,
    paddingBottom: 45,
  },
  topBar: {
    backgroundColor: "#fff",
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#f5dfeb",
  },
  topBarSmall: {
    color: "#d875a7",
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "bold",
  },
  topBarTitle: {
    color: "#453541",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 4,
  },
  profile: {
    backgroundColor: "#ff99cc",
    height: 43,
    width: 43,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: {
    color: "#fff",
    fontWeight: "bold",
  },
  logo: {
    color: "#ff99cc",
    fontSize: 70,
    textAlign: "center",
  },
  loginTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#453541",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 23,
    color: "#ed75ae",
    fontWeight: "600",
    textAlign: "center",
    marginTop: 25,
  },
  loginDescription: {
    color: "#817681",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  label: {
    color: "#51434f",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 13,
    marginBottom: 7,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f1d5e4",
    borderRadius: 13,
    padding: 15,
    fontSize: 15,
    color: "#443743",
  },
  primaryButton: {
    backgroundColor: "#ff99cc",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    color: "#a18c9b",
    textAlign: "center",
    marginTop: 35,
  },
  greeting: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#453541",
    marginTop: 15,
  },
  description: {
    color: "#817681",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 15,
    lineHeight: 21,
  },
  banner: {
    backgroundColor: "#ff99cc",
    borderRadius: 20,
    padding: 23,
    marginTop: 12,
    marginBottom: 12,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "bold",
  },
  bannerDescription: {
    color: "#fff",
    fontSize: 14,
    marginTop: 8,
  },
  sectionHeading: {
    fontSize: 20,
    color: "#453541",
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 14,
  },
  overviewGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  overviewCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    width: "31%",
    alignItems: "center",
    borderColor: "#f5dfeb",
    borderWidth: 1,
  },
  overviewNumber: {
    color: "#ed75ae",
    fontSize: 25,
    fontWeight: "bold",
  },
  overviewLabel: {
    color: "#817681",
    fontSize: 10,
    textAlign: "center",
    marginTop: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 17,
    padding: 15,
    width: "48%",
    minHeight: 165,
    borderWidth: 1,
    borderColor: "#f5dfeb",
  },
  cardIcon: {
    fontSize: 29,
    marginBottom: 10,
  },
  cardTitle: {
    color: "#443743",
    fontSize: 15,
    fontWeight: "bold",
  },
  cardDescription: {
    color: "#8b7c88",
    fontSize: 12,
    marginTop: 7,
    lineHeight: 17,
  },
  openText: {
    color: "#dc72a6",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 12,
  },
  sectionIcon: {
    fontSize: 35,
    marginTop: 15,
  },
  backButton: {
    marginTop: 10,
    marginBottom: 5,
  },
  backText: {
    color: "#d45c91",
    fontWeight: "bold",
    fontSize: 15,
  },
  countCard: {
    backgroundColor: "#fff",
    borderRadius: 17,
    padding: 19,
    alignItems: "center",
    borderColor: "#f5dfeb",
    borderWidth: 1,
  },
  countNumber: {
    fontSize: 35,
    color: "#ed75ae",
    fontWeight: "bold",
  },
  countLabel: {
    color: "#817681",
    marginTop: 5,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#f5dfeb",
  },
  formTitle: {
    color: "#443743",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  cancelButton: {
    padding: 13,
    alignItems: "center",
  },
  cancelText: {
    color: "#d45c91",
    fontWeight: "bold",
  },
  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f1d5e4",
    borderRadius: 13,
    padding: 15,
    color: "#443743",
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#f5dfeb",
  },
  emptyIcon: {
    fontSize: 35,
    marginBottom: 12,
  },
  recordCard: {
    backgroundColor: "#fff",
    borderRadius: 17,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#f5dfeb",
  },
  recordTitle: {
    color: "#443743",
    fontWeight: "bold",
    fontSize: 17,
    marginBottom: 10,
  },
  recordDetail: {
    color: "#817681",
    fontSize: 13,
    marginTop: 5,
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 15,
  },
  editButton: {
    backgroundColor: "#e9d9f5",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#f8dce5",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  actionText: {
    color: "#65485b",
    fontWeight: "bold",
  },
  logout: {
    padding: 17,
    alignItems: "center",
    marginTop: 20,
  },
  logoutText: {
    color: "#d45c91",
    fontWeight: "bold",
  },
  bottomText: {
    color: "#b5a5b0",
    textAlign: "center",
    fontSize: 11,
    marginBottom: 15,
  },
});
