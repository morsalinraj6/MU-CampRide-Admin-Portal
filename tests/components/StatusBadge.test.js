import {render,screen} from "@testing-library/react";
import StatusBadge from "@/components/StatusBadge";
test.each(["Approved","Pending","Open","Resolved","Blocked"])("renders %s",status=>{render(<StatusBadge status={status}/>);expect(screen.getByText(status)).toBeInTheDocument()});
