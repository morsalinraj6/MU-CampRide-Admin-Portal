import {render,screen} from "@testing-library/react";
import BrandLogo from "@/components/BrandLogo";
test("shows MU CampRide branding",()=>{render(<BrandLogo/>);expect(screen.getByText("MU CampRide")).toBeInTheDocument();expect(screen.getByText("Admin Portal")).toBeInTheDocument()});
