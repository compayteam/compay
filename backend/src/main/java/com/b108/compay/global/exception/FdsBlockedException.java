package com.b108.compay.global.exception;

public class FdsBlockedException extends CustomException {
    public FdsBlockedException() {
        super(ErrorCode.FDS_BLOCKED);
    }
}
