import React, { useState } from 'react'
import { useTable } from '@tanstack/react-table'


const columns = [
    {accessorKey: "id",
    header: "ID",

    },
    {accessorKey: "title",
        header: "Title"
        
    },
        {accessorKey: "status",
            header: "Status"
        
    },
        {accessorKey: "severity",
            header: "Severity"
        
    },
    {
        accessorKey: "assignee",
        header:"Assignee"
    }

]


const BugTable = () => {

    const [bugData, setBugData] = useState([])



  return (
    <div>

    </div>
  )
}

export default BugTable