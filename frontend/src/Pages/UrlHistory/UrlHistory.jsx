import { useEffect } from 'react';
import React from 'react'
import { useState } from 'react';
import { Button, Modal, Table } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Service from "../../utils/http";
import { TextInput } from '@mantine/core';

export const UrlHistory = () => {
  const [opened, { open, close }] = useDisclosure(false);
    const [updatedData, setUpdatedData] = useState({});
    const [data, setData] = useState([]);
    const [shortCode, setShortCode] = useState("");
    const [rows, setRows] = useState([]);
    
    
    useEffect(() => {
      if(data && data.length > 0) {
        setRows(data.map((element) => (
          <Table.Tr key={element._id}>
            <Table.Td>{element.originalUrl}</Table.Td>
            <Table.Td>{element.shortCode}</Table.Td>
            <Table.Td>{element.clickCount}</Table.Td>
            <Table.Td>{element.createdAt}</Table.Td>
            <Table.Td>{element.expiresAt}</Table.Td>
            <Table.Td>
              <Button variant="filled" onClick={() => handleUpdate(element)}>
                Edit
              </Button>
            </Table.Td>
          </Table.Tr>
        )));
      }
    }, [data]);
    const handleSubmit = async () => {
      await updateRecord(shortCode, updatedData);
      close();
      await fetchHistory();
    }
    
    const updateRecord = async (shortCode, updatedData) => {
      try {
        const response = await service.patch(`s/${shortCode}`, updatedData);
        console.log("URL updated successfully:", response);
      } catch (error) {
        console.error("Error updating URL:", error.message);
      }
    }
    
    const handleUpdate = (element) => {
      setShortCode(element.shortCode);
      setUpdatedData({originalUrl: element.originalUrl, 
        title: element.title,
      });
      console.log("ENTERED");
      open();
    }
    const service = new Service();
    
    const fetchHistory = async () => {
      try {
        const response = await service.get("user/my/urls");
        console.log("URL history fetched successfully:", response.shortURLs);
        setData(response.shortURLs);
      } catch(error) {
        console.error('Error fetching URL history:', error.message);
      }
    }


    useEffect(() => {
        fetchHistory();
    }, []);
  return (
    <div>
      <Table highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>OriginalUrl</Table.Th>
          <Table.Th>Shortlink</Table.Th>
          <Table.Th>Clicks</Table.Th>
          <Table.Th>Created At</Table.Th>
          <Table.Th>Expires At</Table.Th>
          <Table.Th>Actions</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
      <Modal opened={opened} onClose={close} title="Edit URL:">
        <TextInput
      label="OriginalUrl"
      description="Enter the Original URL."
      placeholder="Input placeholder"
      onChange={(event) =>
      {
          setUpdatedData({...updatedData, originalUrl: event.target.value});
      }
        }
        />
        <TextInput
      label="Title"
      description="Enter the title for the URL."
      placeholder="Input placeholder"
      onChange={(event)=>
      {
        setUpdatedData({...updatedData, title: event.target.value});
      }
      }
      />
       <Button filled
                   onClick={() => {
                       handleSubmit();
                   }}>Update
        </Button>
    </Modal>
    </div>
  )
}
export default UrlHistory;
