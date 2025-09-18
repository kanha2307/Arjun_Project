import { Info } from "lucide-react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table"
import Apply from "./Apply"
import { useAppContext } from "../context/Usercontext"



export function DataTable({invoices}) {
    const {select} = useAppContext()
    const {setget} = useAppContext()
  return (
    
    <div className="flex flex-col items-start gap-4 w-full h-screen ">
     <Apply/>
   <div className="border overflow-hidden rounded-lg w-full">
     <Table  >
     
      <TableHeader className=" overflow-hidden">
        <TableRow className={`bg-[#F7F8F7] font-inter-tight font-medium text-[14px] text-[#737571]`} >
          <TableHead className="border-r ">S.No.</TableHead>
          <TableHead className="border-r">Company</TableHead>
          <TableHead className="border-r" >Location</TableHead>
          <TableHead className="border-r">Department</TableHead>
          <TableHead className="border-r">Job Role</TableHead>
          <TableHead className="border-r">Email</TableHead>
          <TableHead className=" border-r">Review</TableHead>
          <TableHead className=" ">{select == 2 && <h1>Status</h1>||
                                    select == 3 && <h1>Action</h1>||
                                    select ==4 && <h1>Action</h1>
          }</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow className="font-inter-tight font-normal text-[#0A0A0A]" key={invoice.id}>
            <TableCell className="font-medium border-r">{invoice.id}</TableCell>
            <TableCell className="border-r">{invoice.company}</TableCell>
            <TableCell className="border-r">{invoice.location}</TableCell>
            <TableCell className="border-r">{invoice.dept}</TableCell>
            <TableCell className="border-r">{invoice.job}</TableCell>
            <TableCell className="border-r">{invoice.email}</TableCell>
            <TableCell className="border-r flex items-center justify-between">{invoice.review} <Info onClick={()=>{
                  setget(true)
            }} className="text-[#3B82F6]"/></TableCell>
            <TableCell className=" ">{select == 2 && <button className={`rounded-md py-1 px-2 flex items-center gap-1 bg-[#EFF0EF] w-[120px] justify-center ${invoice.status=='Approved' && 'bg-[#BBF7D0]'} `}>{invoice.status}</button>||
                                      select == 3 &&  invoice.status.map((item)=>(
                                       <div className="flex items-center w-full gap-2   ">
                                          <button className="rounded-md flex py-2 px-2 gap-2 bg-[#FFFFFF] border text-[#22C55E]">{item.Approve}</button>
                                         
                                         <button className="rounded-md flex py-2 px-2 gap-2 bg-[#FFFFFF] border text-[#EF4444]">{item.Reject}</button>

                                       </div>
                                      )) ||
                                      select == 4 && <button className="text-[#EF4444] font-semibold font-inter-tight text-[14px] flex items-center gap-2 border border-[#E3E3E2] py-2 px-2 rounded-md bg-[#FFFFFF] ">{invoice.status}</button>

                    
                                    
            }</TableCell>
          </TableRow>
        ))}
      </TableBody>
     
    </Table>
   </div>
    </div>
  )
}
