import React, { useEffect, useState } from "react";
import { Container, Stack, Avatar, Text } from "@mantine/core";
import Service from "../../utils/http";

export function ProfilePage () {

    const service = new Service();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        try {
            const response = await service.get("user/me");
            console.log(response);
            setUser(response);

        } catch (error) {
            console.error("Error fetching user data:", error);

        } finally {
            setLoading(false);
              }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <div>No user data available.</div>;
    }

    return (
        <div>
            <Container>
                <Stack
                    h={300}
                    bg="var(--mantine-color-body)"
                    align="center"
                    justify="center"
                    gap="lg"
                >
                    <Avatar
                        src={user.avatar}
                        size={150}
                        radius={150}
                        alt="profile"
                    />

                    <Text>{user.name}</Text>

                    <Text>{user.email}</Text>

                    <Text>
                        {new Date(user.createdAt).toLocaleDateString()}
                    </Text>
                </Stack>
            </Container>
        </div>
    );
};

