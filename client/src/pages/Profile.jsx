import Layout from "../components/Layout";

function Profile() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <Layout>
      <h1>Student Profile</h1>

      <div className="section">
        <h3>Name : {user?.name}</h3>

        <h3>Email : {user?.email}</h3>

        <h3>Role : {user?.role}</h3>
      </div>
    </Layout>
  );
}

export default Profile;