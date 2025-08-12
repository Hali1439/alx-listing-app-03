import type { NextPage } from "next";
import Pill from "@/components/Pill";

const Home: NextPage = () => {
  const filters = ["Top Villa", "Self Checkin", "Pet Friendly"];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-100 py-12 text-center">
        <h1 className="text-3xl font-bold">Find your favorite place here!</h1>
        <p className="mt-2 text-lg">
          The best prices for over 2 million properties worldwide.
        </p>
      </section>

      {/* Filters Section */}
      <section className="flex gap-3 px-6 py-4 overflow-x-auto">
        {filters.map((filter, i) => (
          <Pill key={i} label={filter} />
        ))}
      </section>

      {/* Listings Section */}
      <section className="px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* cards will go here */}
        </div>
      </section>
    </div>
  );
};

// ✅ This is what fixes your error
export default Home;
