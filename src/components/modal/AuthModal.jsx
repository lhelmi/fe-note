"use client"
import React, { useState, useEffect } from "react";
import { Modal, Tabs, Form, Input, Button } from "antd";

export const AuthModal = ({ open, onClose }) => {
    const [tab, setTab] = useState('login');
    const formKey = open ? 'open' : 'closed'
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={560}
            title={<span className="text-xl font-semibold">Welcome</span>}
        >
            <Tabs
                accessKey={tab}
                onChange={setTab}
                items={[
                    {
                        key: 'login',
                        label: 'Login',
                        children: (
                            <Form
                                key={`login-${formKey}`}
                                layout="vertical"
                                preserver="false"
                            >
                                <Form.Item name="username" label="Username">
                                    <Input placeholder="Baggins" autoComplete="username" />
                                </Form.Item>
                                <Form.Item name="password" label="Password">
                                    <Input.Password name="password" label="Password" placeholder="*****" autoComplete="current-password" />
                                </Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    className="bg-(--secondary-color) mt-2"
                                    block
                                >
                                    Login
                                </Button>
                            </Form>
                        )
                    },
                    {
                        key: 'register',
                        label: 'Register',
                        children: (
                            <Form
                                key={`register-${formKey}`}
                                layout="vertical"
                                preserver="false"
                            >
                                <Form.Item name="username" label="Username">
                                    <Input placeholder="Baggins" autoComplete="username" />
                                </Form.Item>
                                <Form.Item name="email" label="Email">
                                    <Input placeholder="email@email.com" autoComplete="email" />
                                </Form.Item>
                                <Form.Item name="password" label="Password">
                                    <Input.Password name="password" placeholder="min 6 char" minLength={6} autoComplete="current-password"/>
                                </Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    className="bg-(--secondary-color)"
                                    block
                                >
                                    Register
                                </Button>
                            </Form>
                        )
                    },
                ]}
            >

            </Tabs>
        </Modal>
    );
}