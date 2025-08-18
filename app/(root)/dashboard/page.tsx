import Link from "next/link";
import React from "react";

const Dashboard = () => {
  return (
    <div>
      Dashboard <Link href="/dashboard/search">Search</Link>{" "}
    </div>
  );
};

export default Dashboard;
